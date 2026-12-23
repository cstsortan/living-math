// The rule on the CPU, one plain loop per cell. Slow and easy to check: the tests hold the GPU
// versions to it, and it to the published programs.

import type { Cells } from './cells.ts';
import { bump, MAX_KERNELS, quadrant, type Rule } from './model.ts';

export interface World {
  w: number;
  h: number;
  /** One Float32Array of w*h cells per channel. */
  a: Float32Array[];
}

export function emptyWorld(w: number, h: number, channels: number): World {
  return { w, h, a: Array.from({ length: channels }, () => new Float32Array(w * h)) };
}

/** Put a creature into the world with its top left corner at (x, y), wrapping at the edges. */
export function place(world: World, cells: Cells, x: number, y: number): void {
  const { w, h } = world;
  cells.data.forEach((d, c) => {
    if (c >= world.a.length) return;
    for (let j = 0; j < cells.h; j++) {
      for (let i = 0; i < cells.w; i++) {
        const at = (((y + j) % h) + h) % h * w + ((((x + i) % w) + w) % w);
        world.a[c][at] = Math.max(world.a[c][at], d[j * cells.w + i]);
      }
    }
  });
}

/** One step of the rule. Returns the new world; the old one is left alone. */
export function step(world: World, rule: Rule): World {
  const { w, h } = world, { n, weights } = quadrant(rule), side = n + 1, dt = 1 / rule.T, K = rule.kernels.length;
  // Every cell of the disc: its offset, and where its weights are. A weight at (dx, dy) of the
  // quadrant is also the weight at its three quarter-turns; the centre stands alone.
  const taps: number[] = [];
  for (let dy = 0; dy <= n; dy++) {
    for (let dx = dy === 0 ? 0 : 1; dx <= n && dx * dx + dy * dy <= n * n; dx++) {
      const base = (dy * side + dx) * MAX_KERNELS;
      if (dx === 0) taps.push(0, 0, base);
      else taps.push(dx, dy, base, -dy, dx, base, -dx, -dy, base, dy, -dx, base);
    }
  }
  const next = emptyWorld(w, h, world.a.length);
  const sums = new Float64Array(K), grow = new Float64Array(world.a.length);
  const source = rule.kernels.map((k) => world.a[k.c0]);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      sums.fill(0);
      for (let t = 0; t < taps.length; t += 3) {
        const at = ((y + taps[t + 1] + h) % h) * w + ((x + taps[t] + w) % w), base = taps[t + 2];
        for (let k = 0; k < K; k++) sums[k] += weights[base + k] * source[k][at];
      }
      grow.fill(0);
      const at = y * w + x;
      rule.kernels.forEach((k, ki) => {
        const g = bump(rule.growth, sums[ki], k.m, k.s);
        grow[k.c1] += k.h * (rule.target?.[k.c1] ? g - world.a[k.c1][at] : 2 * g - 1);
      });
      for (let c = 0; c < world.a.length; c++) {
        const v = world.a[c][at] + dt * grow[c];
        next.a[c][at] = rule.soft ? 1 / (1 + Math.exp(-4 * (v - 0.5))) : Math.min(1, Math.max(0, v));
      }
    }
  }
  return next;
}

/** Total matter, and where its centre is on the torus (in cells). */
export function measure(world: World): { mass: number; x: number; y: number } {
  const { w, h } = world;
  let mass = 0, cx = 0, sx = 0, cy = 0, sy = 0;
  for (const a of world.a) {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const v = a[y * w + x];
        if (!v) continue;
        mass += v;
        cx += v * Math.cos((x / w) * 2 * Math.PI); sx += v * Math.sin((x / w) * 2 * Math.PI);
        cy += v * Math.cos((y / h) * 2 * Math.PI); sy += v * Math.sin((y / h) * 2 * Math.PI);
      }
    }
  }
  const turn = (s: number, c: number, size: number) => ((Math.atan2(s, c) / (2 * Math.PI)) * size + size) % size;
  return { mass, x: turn(sx, cx, w), y: turn(sy, cy, h) };
}
