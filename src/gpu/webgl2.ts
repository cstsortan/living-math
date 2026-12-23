// WebGL2 path: the world lives in half-float textures and every pass is one full-screen draw.

import { kernelTexture, Uniforms, type Backend, type Look, type View } from './backend.ts';
import { advanceSource, DEVELOP, MERGE, PAINT, PEEK, shape, SLOT, STROKE, toGLSL, UNIFORMS_GLSL } from './shaders.ts';

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(float((gl_VertexID & 1) * 4 - 1), float((gl_VertexID >> 1) * 4 - 1), 0.0, 1.0); }`;

// Texture units: the same texture can sit on two, read cell by cell on one and smoothly on the other.
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
${UNIFORMS_GLSL}
uniform sampler2D uState, uStateSmooth, uOlder, uOverlay, uKernel, uFirst, uSecond;
vec4 state(vec2 uv) { return texture(uState, uv); }
vec4 stateSmooth(vec2 uv) { return texture(uStateSmooth, uv); }
vec4 older(vec2 uv) { return texture(uOlder, uv); }
vec4 overlay(vec2 uv) { return texture(uOverlay, uv); }
vec4 kern(int x, int y) { return texelFetch(uKernel, ivec2(x, y), 0); }
vec4 first(vec2 uv) { return texture(uFirst, uv); }
vec4 second(vec2 uv) { return texture(uSecond, uv); }
`;
const UNITS = ['uState', 'uStateSmooth', 'uOlder', 'uOverlay', 'uKernel', 'uFirst', 'uSecond'];
const cells = (name: string) => `layout(location = 0) out vec4 o;\nvoid main() { o = ${name}(gl_FragCoord.xy * u.world.zw); }`;

export function createWebGL2(canvas: HTMLCanvasElement): Backend | null {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  // Drawing into half-float textures is an extension, though nearly every WebGL2 device has it.
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;

  const program = (body: string) => {
    const p = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, HEAD + body]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`shader: ${gl.getShaderInfoLog(s)}`);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`program: ${gl.getProgramInfoLog(p)}`);
    gl.useProgram(p);
    gl.uniformBlockBinding(p, gl.getUniformBlockIndex(p, 'Uniforms'), 0);
    UNITS.forEach((name, unit) => gl.uniform1i(gl.getUniformLocation(p, name), unit));
    return p;
  };
  const texture = (format: number, w: number, h: number) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h);
    return t;
  };
  const target = (...textures: WebGLTexture[]) => {
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    textures.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
    gl.drawBuffers(textures.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
    return f;
  };
  const sampler = (filter: number) => {
    const s = gl.createSampler();
    gl.samplerParameteri(s, gl.TEXTURE_MIN_FILTER, filter); gl.samplerParameteri(s, gl.TEXTURE_MAG_FILTER, filter);
    gl.samplerParameteri(s, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.samplerParameteri(s, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return s;
  };
  const near = sampler(gl.NEAREST), smooth = sampler(gl.LINEAR);
  [near, smooth, near, near, near, smooth, smooth].forEach((s, unit) => gl.bindSampler(unit, s));
  gl.bindVertexArray(gl.createVertexArray());
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.PACK_ALIGNMENT, 1);

  const uniforms = new Uniforms(), block = gl.createBuffer();
  gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, block);
  gl.bufferData(gl.UNIFORM_BUFFER, uniforms.data, gl.DYNAMIC_DRAW);

  const stroke = program(toGLSL(STROKE) + cells('stroke')), merge = program(toGLSL(MERGE) + cells('merge'));
  const peek = program(toGLSL(PEEK) + cells('peek'));
  const develop = program(`${toGLSL(DEVELOP)}
layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { vec2 uv = gl_FragCoord.xy * u.world.zw; o0 = blend(uv); o1 = slope(uv); }`);
  // The canvas has its first row at the bottom; the world has it at the top.
  const paint = program(`${toGLSL(PAINT)}
layout(location = 0) out vec4 o;
void main() { o = paint(vec2(gl_FragCoord.x, u.screen.y - gl_FragCoord.y) * u.screen.zw); }`);
  const advances = new Map<string, WebGLProgram>();

  let w = 0, h = 0, advance: WebGLProgram = stroke;
  // Three copies of the world take turns: the step before, the latest, and one to write into.
  let states: { texture: WebGLTexture; target: WebGLFramebuffer }[] = [];
  let developed: WebGLTexture[] = [], developTarget: WebGLFramebuffer | null = null;
  let bytes: WebGLTexture | null = null, bytesTarget: WebGLFramebuffer | null = null, kernel: WebGLTexture | null = null;
  let older = 0, latest = 1, spare = 2;
  const readBuffer = gl.createBuffer();

  /** Run a program over a target, with these textures on the units it reads. */
  const pass = (p: WebGLProgram, to: WebGLFramebuffer | null, width: number, height: number, units: Record<number, WebGLTexture | null>) => {
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, uniforms.data);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to);
    gl.viewport(0, 0, width, height);
    gl.useProgram(p);
    for (const [unit, t] of Object.entries(units)) { gl.activeTexture(gl.TEXTURE0 + Number(unit)); gl.bindTexture(gl.TEXTURE_2D, t); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  /** A pass that makes a new latest world out of the current one. */
  const rewrite = (p: WebGLProgram) => {
    pass(p, states[spare].target, w, h, { 0: states[latest].texture, 1: states[latest].texture, 3: bytes });
    [latest, spare] = [spare, latest];
  };
  const paintTo = (to: WebGLFramebuffer | null, width: number, height: number, blend: number, seconds: number, view: View, look: Look) => {
    uniforms.frame(blend, seconds, view, look, width, height);
    pass(develop, developTarget, w, h, { 0: states[latest].texture, 2: states[older].texture });
    pass(paint, to, width, height, { 5: developed[0], 6: developed[1] });
  };

  const backend: Backend = {
    kind: 'webgl2',
    world(width, height, rule) {
      for (const s of states) { gl.deleteTexture(s.texture); gl.deleteFramebuffer(s.target); }
      for (const t of [...developed, bytes]) gl.deleteTexture(t);
      gl.deleteFramebuffer(developTarget); gl.deleteFramebuffer(bytesTarget);
      w = width; h = height;
      states = [0, 1, 2].map(() => { const t = texture(gl.RGBA16F, w, h); return { texture: t, target: target(t) }; });
      developed = [texture(gl.RGBA16F, w, h), texture(gl.RGBA16F, w, h)];
      developTarget = target(...developed);
      bytes = texture(gl.RGBA8, w, h);
      bytesTarget = target(bytes);
      for (const s of states) { gl.bindFramebuffer(gl.FRAMEBUFFER, s.target); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
      uniforms.set(SLOT.world, w, h, 1 / w, 1 / h);
      backend.tune(rule);
    },
    tune(rule) {
      const key = shape(rule);
      if (!advances.has(key)) advances.set(key, program(toGLSL(advanceSource(rule)) + cells('advance')));
      advance = advances.get(key)!;
      uniforms.rule(rule);
      const k = kernelTexture(rule);
      gl.deleteTexture(kernel);
      kernel = texture(gl.RGBA32F, k.width, k.height);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, k.width, k.height, gl.RGBA, gl.FLOAT, k.data);
    },
    write(data, replace) {
      gl.bindTexture(gl.TEXTURE_2D, bytes);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data);
      uniforms.set(SLOT.drag, 0, 0, 0, replace ? 1 : 0);
      rewrite(merge);
      // A new world has no step before it to blend from.
      if (replace) pass(merge, states[older].target, w, h, { 0: states[latest].texture, 3: bytes });
    },
    stroke(x, y, dx, dy, radius, feed) {
      uniforms.set(SLOT.brush, x, y, radius, feed);
      uniforms.set(SLOT.drag, dx, dy);
      rewrite(stroke);
    },
    advance() {
      pass(advance, states[older].target, w, h, { 0: states[latest].texture, 4: kernel });
      [older, latest] = [latest, older];
    },
    draw(blend, seconds, view, look) {
      paintTo(null, canvas.width, canvas.height, blend, seconds, view, look);
    },
    async peek() {
      pass(peek, bytesTarget, w, h, { 0: states[latest].texture });
      // Read without making the page wait for the GPU: into a buffer now, out of it when it is ready.
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, readBuffer);
      gl.bufferData(gl.PIXEL_PACK_BUFFER, w * h * 4, gl.STREAM_READ);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, 0);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)!, size = w * h * 4;
      gl.flush();
      while (gl.clientWaitSync(sync, 0, 0) === gl.TIMEOUT_EXPIRED) await new Promise((r) => setTimeout(r, 4));
      gl.deleteSync(sync);
      const out = new Uint8Array(size);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, readBuffer);
      gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, out);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      return out;
    },
    async picture(width, height, view, look) {
      const t = texture(gl.RGBA8, width, height), f = target(t);
      paintTo(f, width, height, 1, 0, view, look);
      const rows = new Uint8Array(width * height * 4), out = new Uint8ClampedArray(rows.length);
      gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, rows);
      // The painter draws for a canvas, whose first row is the bottom one.
      for (let y = 0; y < height; y++) out.set(rows.subarray(y * width * 4, (y + 1) * width * 4), (height - 1 - y) * width * 4);
      gl.deleteFramebuffer(f); gl.deleteTexture(t);
      return out;
    },
    resize(width, height) {
      canvas.width = width; canvas.height = height;
    },
  };
  return backend;
}
