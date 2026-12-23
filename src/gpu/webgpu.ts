// WebGPU path: the step is a compute shader writing straight into a texture; the rest are draws.

import { kernelTexture, Uniforms, type Backend, type Look, type View } from './backend.ts';
import { advanceSource, DEVELOP, MERGE, PAINT, PEEK, shape, SLOT, STROKE, UNIFORMS_WGSL } from './shaders.ts';

const DRAW_HEAD = /* wgsl */ `${UNIFORMS_WGSL}
@group(0) @binding(0) var<uniform> u: Uniforms;
@group(0) @binding(1) var near: sampler;
@group(0) @binding(2) var soft: sampler;
@group(0) @binding(3) var texA: texture_2d<f32>;
@group(0) @binding(4) var texB: texture_2d<f32>;
fn state(uv: vec2f) -> vec4f { return textureSampleLevel(texA, near, uv, 0.0); }
fn stateSmooth(uv: vec2f) -> vec4f { return textureSampleLevel(texA, soft, uv, 0.0); }
fn older(uv: vec2f) -> vec4f { return textureSampleLevel(texB, near, uv, 0.0); }
fn overlay(uv: vec2f) -> vec4f { return textureSampleLevel(texB, near, uv, 0.0); }
fn first(uv: vec2f) -> vec4f { return textureSampleLevel(texA, soft, uv, 0.0); }
fn second(uv: vec2f) -> vec4f { return textureSampleLevel(texB, soft, uv, 0.0); }
@vertex fn vertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32(i32(i & 1u) * 4 - 1), f32(i32(i >> 1u) * 4 - 1), 0.0, 1.0);
}
`;
const cells = (name: string) => `@fragment fn fragment(@builtin(position) at: vec4f) -> @location(0) vec4f { return ${name}(at.xy * u.world.zw); }`;

const COMPUTE_HEAD = /* wgsl */ `${UNIFORMS_WGSL}
@group(0) @binding(0) var<uniform> u: Uniforms;
@group(0) @binding(1) var near: sampler;
@group(0) @binding(2) var source: texture_2d<f32>;
@group(0) @binding(3) var kernel: texture_2d<f32>;
@group(0) @binding(4) var next: texture_storage_2d<rgba16float, write>;
fn state(uv: vec2f) -> vec4f { return textureSampleLevel(source, near, uv, 0.0); }
fn kern(x: i32, y: i32) -> vec4f { return textureLoad(kernel, vec2i(x, y), 0); }
`;
const COMPUTE_MAIN = /* wgsl */ `
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= u.world.x || f32(id.y) >= u.world.y) { return; }
  textureStore(next, id.xy, advance((vec2f(id.xy) + 0.5) * u.world.zw));
}`;

export async function createWebGPU(canvas: HTMLCanvasElement): Promise<Backend | null> {
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  const device = await adapter?.requestDevice();
  const context = canvas.getContext('webgpu');
  if (!device || !context) return null;
  const format = navigator.gpu.getPreferredCanvasFormat();
  context.configure({ device, format, alphaMode: 'opaque' });

  const drawLayout = device.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: GPUShaderStage.FRAGMENT, buffer: {} },
      { binding: 1, visibility: GPUShaderStage.FRAGMENT, sampler: { type: 'non-filtering' } },
      { binding: 2, visibility: GPUShaderStage.FRAGMENT, sampler: {} },
      { binding: 3, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 4, visibility: GPUShaderStage.FRAGMENT, texture: {} },
    ],
  });
  const computeLayout = device.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: {} },
      { binding: 1, visibility: GPUShaderStage.COMPUTE, sampler: { type: 'non-filtering' } },
      { binding: 2, visibility: GPUShaderStage.COMPUTE, texture: {} },
      { binding: 3, visibility: GPUShaderStage.COMPUTE, texture: { sampleType: 'unfilterable-float' } },
      { binding: 4, visibility: GPUShaderStage.COMPUTE, storageTexture: { format: 'rgba16float' } },
    ],
  });
  const drawPipeline = (body: string, formats: GPUTextureFormat[]) => {
    const module = device.createShaderModule({ code: DRAW_HEAD + body });
    return device.createRenderPipeline({
      layout: device.createPipelineLayout({ bindGroupLayouts: [drawLayout] }),
      vertex: { module }, fragment: { module, targets: formats.map((f) => ({ format: f })) },
    });
  };
  const stroke = drawPipeline(STROKE + cells('stroke'), ['rgba16float']);
  const merge = drawPipeline(MERGE + cells('merge'), ['rgba16float']);
  const peek = drawPipeline(PEEK + cells('peek'), ['rgba8unorm']);
  const develop = drawPipeline(`${DEVELOP}
struct Developed { @location(0) cells: vec4f, @location(1) slope: vec4f }
@fragment fn fragment(@builtin(position) at: vec4f) -> Developed { let uv = at.xy * u.world.zw; return Developed(blend(uv), slope(uv)); }`, ['rgba16float', 'rgba16float']);
  const paintBody = `${PAINT}
@fragment fn fragment(@builtin(position) at: vec4f) -> @location(0) vec4f { return paint(at.xy * u.screen.zw); }`;
  const paint = drawPipeline(paintBody, [format]), paintBytes = drawPipeline(paintBody, ['rgba8unorm']);
  const advances = new Map<string, GPUComputePipeline>();

  const near = device.createSampler({ addressModeU: 'repeat', addressModeV: 'repeat' });
  const soft = device.createSampler({ addressModeU: 'repeat', addressModeV: 'repeat', magFilter: 'linear', minFilter: 'linear' });
  const uniforms = new Uniforms();
  const block = device.createBuffer({ size: uniforms.data.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });

  let w = 0, h = 0, advance: GPUComputePipeline | null = null;
  let states: GPUTexture[] = [], developed: GPUTexture[] = [], kernel: GPUTexture | null = null;
  let bytes!: GPUTexture, bytesOut!: GPUTexture;
  let older = 0, latest = 1, spare = 2;

  const texture = (fmt: GPUTextureFormat, width: number, height: number, usage: number) => device.createTexture({ size: [width, height], format: fmt, usage });
  /** One draw over the targets, reading two textures. Sent at once, so each pass sees its own uniforms. */
  const pass = (pipeline: GPURenderPipeline, targets: GPUTextureView[], a: GPUTexture, b: GPUTexture) => {
    device.queue.writeBuffer(block, 0, uniforms.data);
    const encoder = device.createCommandEncoder();
    const p = encoder.beginRenderPass({ colorAttachments: targets.map((view) => ({ view, loadOp: 'clear' as const, storeOp: 'store' as const })) });
    p.setPipeline(pipeline);
    p.setBindGroup(0, device.createBindGroup({
      layout: drawLayout,
      entries: [{ binding: 0, resource: { buffer: block } }, { binding: 1, resource: near }, { binding: 2, resource: soft },
        { binding: 3, resource: a.createView() }, { binding: 4, resource: b.createView() }],
    }));
    p.draw(3);
    p.end();
    device.queue.submit([encoder.finish()]);
  };
  const rewrite = (pipeline: GPURenderPipeline) => {
    pass(pipeline, [states[spare].createView()], states[latest], bytes);
    [latest, spare] = [spare, latest];
  };
  const paintTo = (pipeline: GPURenderPipeline, to: GPUTextureView, width: number, height: number, blend: number, seconds: number, view: View, look: Look) => {
    uniforms.frame(blend, seconds, view, look, width, height);
    pass(develop, developed.map((t) => t.createView()), states[latest], states[older]);
    pass(pipeline, [to], developed[0], developed[1]);
  };
  /** Copy an 8-bit texture out to the CPU, row by row (rows in the copy are padded to 256 bytes). */
  const read = async (from: GPUTexture, width: number, height: number, out: Uint8Array | Uint8ClampedArray) => {
    const stride = Math.ceil((width * 4) / 256) * 256;
    const buffer = device.createBuffer({ size: stride * height, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
    const encoder = device.createCommandEncoder();
    encoder.copyTextureToBuffer({ texture: from }, { buffer, bytesPerRow: stride }, [width, height]);
    device.queue.submit([encoder.finish()]);
    await buffer.mapAsync(GPUMapMode.READ);
    const rows = new Uint8Array(buffer.getMappedRange());
    for (let y = 0; y < height; y++) out.set(rows.subarray(y * stride, y * stride + width * 4), y * width * 4);
    buffer.destroy();
  };

  const backend: Backend = {
    kind: 'webgpu',
    world(width, height, rule) {
      for (const t of [...states, ...developed, bytes, bytesOut]) (t as GPUTexture | undefined)?.destroy();
      w = width; h = height;
      const T = GPUTextureUsage;
      states = [0, 1, 2].map(() => texture('rgba16float', w, h, T.TEXTURE_BINDING | T.STORAGE_BINDING | T.RENDER_ATTACHMENT));
      developed = [0, 1].map(() => texture('rgba16float', w, h, T.TEXTURE_BINDING | T.RENDER_ATTACHMENT));
      bytes = texture('rgba8unorm', w, h, T.TEXTURE_BINDING | T.COPY_DST);
      bytesOut = texture('rgba8unorm', w, h, T.RENDER_ATTACHMENT | T.COPY_SRC);
      uniforms.set(SLOT.world, w, h, 1 / w, 1 / h);
      backend.tune(rule);
    },
    tune(rule) {
      const key = shape(rule);
      if (!advances.has(key)) {
        advances.set(key, device.createComputePipeline({
          layout: device.createPipelineLayout({ bindGroupLayouts: [computeLayout] }),
          compute: { module: device.createShaderModule({ code: COMPUTE_HEAD + advanceSource(rule) + COMPUTE_MAIN }) },
        }));
      }
      advance = advances.get(key)!;
      uniforms.rule(rule);
      const k = kernelTexture(rule);
      kernel?.destroy();
      kernel = texture('rgba32float', k.width, k.height, GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST);
      device.queue.writeTexture({ texture: kernel }, k.data, { bytesPerRow: k.width * 16 }, [k.width, k.height]);
    },
    write(data, replace) {
      device.queue.writeTexture({ texture: bytes }, data, { bytesPerRow: w * 4 }, [w, h]);
      uniforms.set(SLOT.drag, 0, 0, 0, replace ? 1 : 0);
      rewrite(merge);
      // A new world has no step before it to blend from.
      if (replace) pass(merge, [states[older].createView()], states[latest], bytes);
    },
    stroke(x, y, dx, dy, radius, feed) {
      uniforms.set(SLOT.brush, x, y, radius, feed);
      uniforms.set(SLOT.drag, dx, dy);
      rewrite(stroke);
    },
    advance() {
      device.queue.writeBuffer(block, 0, uniforms.data);
      const encoder = device.createCommandEncoder(), p = encoder.beginComputePass();
      p.setPipeline(advance!);
      p.setBindGroup(0, device.createBindGroup({
        layout: computeLayout,
        entries: [{ binding: 0, resource: { buffer: block } }, { binding: 1, resource: near },
          { binding: 2, resource: states[latest].createView() }, { binding: 3, resource: kernel!.createView() },
          { binding: 4, resource: states[older].createView() }],
      }));
      p.dispatchWorkgroups(Math.ceil(w / 8), Math.ceil(h / 8));
      p.end();
      device.queue.submit([encoder.finish()]);
      [older, latest] = [latest, older];
    },
    draw(blend, seconds, view, look) {
      paintTo(paint, context.getCurrentTexture().createView(), canvas.width, canvas.height, blend, seconds, view, look);
    },
    async peek() {
      pass(peek, [bytesOut.createView()], states[latest], bytes);
      const out = new Uint8Array(w * h * 4);
      await read(bytesOut, w, h, out);
      return out;
    },
    async picture(width, height, view, look) {
      const t = texture('rgba8unorm', width, height, GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC);
      paintTo(paintBytes, t.createView(), width, height, 1, 0, view, look);
      const out = new Uint8ClampedArray(width * height * 4);
      await read(t, width, height, out);
      t.destroy();
      return out;
    },
    resize(width, height) {
      canvas.width = width; canvas.height = height;
    },
  };
  return backend;
}
