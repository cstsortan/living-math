// The shaders, written once. The source below is WGSL restricted to what converts to GLSL by
// renaming: every `let`, `var` and `const` names its type, functions are plain, and textures are
// read through small helpers that each backend defines for itself (state, older, overlay, kern,
// first, second). Both backends lay the uniforms out the same way: a block of vec4s.

import { reach, type Rule } from '../lenia/model.ts';

/** Slots of the uniform block, in vec4s. */
export const SLOT = { world: 0, sim: 1, brush: 2, drag: 3, feed: 4, view: 5, screen: 6, look: 7, ink: 8, p: 16 };
export const SLOTS = 32;
export const INKS = 8;

export const UNIFORMS_WGSL = /* wgsl */ `
struct Uniforms {
  world: vec4f,    // width, height, 1/width, 1/height of the world in cells
  sim: vec4f,      // dt, blend between the last two steps, seconds, channels
  brush: vec4f,    // x, y, radius in cells; matter added at the centre
  drag: vec4f,     // how far the finger moved, in cells; unused; 1 to replace when merging
  feed: vec4f,     // which channels take the added matter
  view: vec4f,     // centre and size of the part of the world on screen, as fractions of it
  screen: vec4f,   // width, height, 1/width, 1/height of the picture in pixels
  look: vec4f,     // relief, glow, growth light, grain
  ink: array<vec4f, 8>,
  p: array<vec4f, 16>,   // per kernel: growth centre, growth width, weight
}`;

export const UNIFORMS_GLSL = /* glsl */ `
layout(std140) uniform Uniforms {
  vec4 world; vec4 sim; vec4 brush; vec4 drag; vec4 feed; vec4 view; vec4 screen; vec4 look;
  vec4 ink[8];
  vec4 p[16];
} u;`;

/** What makes two rules need different step shaders. */
export function shape(rule: Rule): string {
  return [reach(rule), rule.growth, rule.channels,
    rule.kernels.map((k) => `${k.c0}${k.c1}${rule.target?.[k.c1] ? 't' : 'g'}`).join('')].join('|');
}

/** One step of the rule for one cell. The kernel loop walks a quadrant; see quadrant(). */
export function advanceSource(rule: Rule): string {
  const n = reach(rule), K = rule.kernels.length, groups = Math.ceil(K / 4);
  const rgb = 'rgb';
  // The four kernels of a group read their channels with one swizzle.
  const swizzle = (g: number) => [0, 1, 2, 3].map((j) => rgb[rule.kernels[g * 4 + j]?.c0 ?? 0]).join('');
  const each = (line: (g: number) => string) => Array.from({ length: groups }, (_, g) => line(g)).join('\n');
  const clip = (c: number) => (c < rule.channels ? `clamp(v.${rgb[c]}, 0.0, 1.0)` : '0.0');
  return /* wgsl */ `
const N: i32 = ${n};
const SIDE: i32 = ${n + 1};

fn bump(x: f32, p: vec4f) -> f32 {
  let d: f32 = x - p.x;
${rule.growth === 'poly'
    ? `  let q: f32 = max(0.0, 1.0 - d * d / (9.0 * p.y * p.y));
  return q * q * q * q;`
    : `  return exp(-d * d / (2.0 * p.y * p.y));`}
}

fn advance(uv: vec2f) -> vec4f {
  let px: vec2f = u.world.zw;
  let a: vec4f = state(uv);
${each((g) => `  var U${g}: vec4f = kern(${g} * SIDE, 0) * a.${swizzle(g)};`)}
  for (var dy: i32 = 0; dy <= N; dy++) {
    for (var dx: i32 = 1; dx <= N; dx++) {
      if (dx * dx + dy * dy > N * N) { break; }
      let d: vec2f = vec2f(f32(dx), f32(dy)) * px;
      let e: vec2f = vec2f(f32(-dy), f32(dx)) * px;
      let S: vec3f = state(uv + d).rgb + state(uv + e).rgb + state(uv - d).rgb + state(uv - e).rgb;
${each((g) => `      U${g} += kern(dx + ${g} * SIDE, dy) * S.${swizzle(g)};`)}
    }
  }
  var H: vec3f = vec3f(0.0);
${rule.kernels.map((k, i) => {
    const U = `U${i >> 2}.${'xyzw'[i & 3]}`, c = 'xyz'[k.c1];
    return rule.target?.[k.c1]
      ? `  H.${c} += u.p[${i}].z * (bump(${U}, u.p[${i}]) - a.${rgb[k.c1]});`
      : `  H.${c} += u.p[${i}].z * (2.0 * bump(${U}, u.p[${i}]) - 1.0);`;
  }).join('\n')}
  let v: vec3f = a.rgb + u.sim.x * H;
  let aura: f32 = (${Array.from({ length: K }, (_, i) => `U${i >> 2}.${'xyzw'[i & 3]}`).join(' + ')}) / ${K}.0;
  return vec4f(${clip(0)}, ${clip(1)}, ${clip(2)}, aura);
}`;
}

/** A finger in the dish: matter added under it, and the field pulled along with it. */
export const STROKE = /* wgsl */ `
fn stroke(uv: vec2f) -> vec4f {
  let size: vec2f = u.world.xy;
  let d: vec2f = (fract(uv - u.brush.xy / size + 0.5) - 0.5) * size;
  let fall: f32 = exp(-dot(d, d) / (2.0 * u.brush.z * u.brush.z));
  let a: vec4f = stateSmooth(uv - u.drag.xy * fall / size);
  return vec4f(clamp(a.rgb + u.feed.rgb * (u.brush.w * fall), vec3f(0.0), vec3f(1.0)), a.a);
}`;

/** Creatures written in from the CPU: kept where they are denser, or replacing everything. */
export const MERGE = /* wgsl */ `
fn merge(uv: vec2f) -> vec4f {
  let a: vec4f = state(uv);
  let t: vec4f = overlay(uv);
  return vec4f(mix(max(a.rgb, t.rgb), t.rgb, u.drag.w), a.a * (1.0 - u.drag.w));
}`;

/** The world as 8-bit numbers, for the CPU to read. */
export const PEEK = /* wgsl */ `
fn peek(uv: vec2f) -> vec4f {
  return state(uv);
}`;

/**
 * Between two steps the picture blends from one to the next, so slow rules still move smoothly.
 * This runs at the world's size and leaves two small textures for the painter: the blended
 * cells, and their slope and rate of change.
 */
export const DEVELOP = /* wgsl */ `
fn blend(uv: vec2f) -> vec4f {
  return mix(older(uv), state(uv), u.sim.y);
}

fn slope(uv: vec2f) -> vec4f {
  let px: vec2f = u.world.zw;
  let one: vec3f = vec3f(1.0);
  let x: f32 = dot(blend(uv + vec2f(px.x, 0.0)).rgb - blend(uv - vec2f(px.x, 0.0)).rgb, one) * 0.5;
  let y: f32 = dot(blend(uv + vec2f(0.0, px.y)).rgb - blend(uv - vec2f(0.0, px.y)).rgb, one) * 0.5;
  let rate: f32 = dot(state(uv).rgb - older(uv).rgb, one);
  return vec4f(x, y, rate, 0.0);
}`;

/** The picture. Cells are a soft, wet, translucent body lit from the upper left. */
export const PAINT = /* wgsl */ `
fn pick(i: i32, uv: vec2f) -> vec4f {
  if (i == 0) { return first(uv); }
  return second(uv);
}

// Smooth (bicubic B-spline) reading of a small texture, as four bilinear reads.
fn cubic(i: i32, uv: vec2f) -> vec4f {
  let size: vec2f = u.world.xy;
  let st: vec2f = uv * size - 0.5;
  let f: vec2f = fract(st);
  let base: vec2f = st - f;
  let f2: vec2f = f * f;
  let f3: vec2f = f2 * f;
  let w0: vec2f = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  let w1: vec2f = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  let w3: vec2f = f3 / 6.0;
  let g0: vec2f = w0 + w1;
  let g1: vec2f = 1.0 - g0;
  let p0: vec2f = (base - 0.5 + w1 / g0) / size;
  let p1: vec2f = (base + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * pick(i, p0) + g1.x * pick(i, vec2f(p1.x, p0.y)))
       + g1.y * (g0.x * pick(i, vec2f(p0.x, p1.y)) + g1.x * pick(i, p1));
}

fn hash(p: vec2f) -> f32 {
  let q: vec3f = fract(vec3f(p.x, p.y, p.x) * 0.1031);
  let r: vec3f = q + dot(q, vec3f(q.y, q.z, q.x) + 33.33);
  return fract((r.x + r.y) * r.z);
}

fn paint(suv: vec2f) -> vec4f {
  let uv: vec2f = u.view.xy + (suv - 0.5) * u.view.zw;
  let c: vec4f = cubic(0, uv);
  let g: vec4f = cubic(1, uv);
  let many: f32 = step(1.5, u.sim.w);

  // How much body there is here, and what colour it is.
  let body: f32 = clamp(c.r + c.g + c.b, 0.0, 1.0);
  let ramp: vec3f = mix(mix(u.ink[0].rgb, u.ink[1].rgb, smoothstep(0.05, 0.55, body)), u.ink[2].rgb, smoothstep(0.5, 1.0, body));
  // Several kinds of matter: the commonest one here gives most of the colour, so mixtures do not go grey.
  let share: vec3f = c.rgb * c.rgb;
  let mixed: vec3f = (share.r * u.ink[0].rgb + share.g * u.ink[1].rgb + share.b * u.ink[2].rgb) / max(share.r + share.g + share.b, 0.0001);
  let pigment: vec3f = mix(ramp, mixed, many);

  // Shape: the cells are a height, and the height has a slope.
  let n: vec3f = normalize(vec3f(-g.xy * u.look.x, 1.0));
  let light: vec3f = normalize(vec3f(-0.45, -0.6, 0.66));
  let mid: vec3f = normalize(light + vec3f(0.0, 0.0, 1.0));
  let diffuse: f32 = 0.55 + 0.45 * dot(n, light);
  let shine: f32 = pow(max(dot(n, mid), 0.0), 48.0);
  let rim: f32 = pow(max(1.0 - n.z, 0.0), 1.5);
  let skin: f32 = smoothstep(0.015, 0.2, body);

  // The water: a quiet gradient, darker at the edges.
  let away: vec2f = suv - 0.5;
  let water: vec3f = mix(u.ink[5].rgb, u.ink[4].rgb, clamp(1.15 - dot(away, away) * 2.6, 0.0, 1.0));

  // The glow of the neighbourhood sum: it reaches past the body, like light in water.
  let aura: f32 = smoothstep(0.0, 0.45, c.a);
  let glow: vec3f = u.ink[3].rgb * aura * aura * u.look.y;

  // Where it grows it lights up; where it shrinks it dims.
  let warm: f32 = max(g.z, 0.0) * u.look.z;
  let cool: f32 = max(-g.z, 0.0) * u.look.z;

  var col: vec3f = water + glow * (1.0 - skin * 0.6);
  let flesh: vec3f = pigment * (diffuse + 0.5 * rim) + u.ink[6].rgb * warm - pigment * cool * 0.5;
  col = mix(col, flesh, skin * (0.55 + 0.45 * body));
  col += u.ink[7].rgb * (shine * skin * 0.9 + rim * skin * 0.25);

  let grain: f32 = (hash(suv * u.screen.xy + u.sim.z) - 0.5) * u.look.w;
  return vec4f(max(col + grain, vec3f(0.0)), 1.0);
}`;

/** The same source as GLSL ES 3.00. */
export function toGLSL(wgsl: string): string {
  const type = (t: string) => t.replace(/^vec([234])f$/, 'vec$1').replace(/^f32$/, 'float').replace(/^i32$/, 'int');
  return wgsl
    .replace(/fn (\w+)\(([^)]*)\) -> (\w+) \{/g, (_, name: string, args: string, out: string) =>
      `${type(out)} ${name}(${args.split(',').map((a) => a.trim().split(': ').reverse().map(type).join(' ')).join(', ')}) {`)
    .replace(/\b(?:let|var) (\w+): (\w+) =/g, (_, name: string, t: string) => `${type(t)} ${name} =`)
    .replace(/\bconst (\w+): (\w+) =/g, (_, name: string, t: string) => `const ${type(t)} ${name} =`)
    .replace(/\bvec([234])f\b/g, 'vec$1').replace(/\bf32\b/g, 'float').replace(/\bi32\b/g, 'int');
}
