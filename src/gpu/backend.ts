// What the app asks of a GPU. Two things answer: WebGPU (the step is a compute shader) and
// WebGL2 (the step is a draw). Both run the same shader source and give the same picture.

import { MAX_KERNELS, quadrant, type Rule } from '../lenia/model.ts';
import { INKS, SLOT, SLOTS } from './shaders.ts';

/** The part of the world on screen: centre and size, as fractions of the world. */
export interface View { x: number; y: number; w: number; h: number }

export interface Look {
  /** Eight colours, r g b each in 0..1: three pigments, glow, water, deep water, growth light, shine. */
  inks: number[];
  relief: number;
  glow: number;
  growth: number;
  grain: number;
}

export interface Backend {
  readonly kind: 'webgpu' | 'webgl2';
  /** A new, empty world of w by h cells under a rule. */
  world(w: number, h: number, rule: Rule): void;
  /** New numbers for the same kind of rule (a mutation). */
  tune(rule: Rule): void;
  /** Write creatures in: w*h*4 bytes, a cell's channels in r, g, b. They replace the world or join it. */
  write(bytes: Uint8Array, replace: boolean): void;
  /** A finger at (x, y) cells that moved (dx, dy): pulls the field along and adds `feed` of matter. */
  stroke(x: number, y: number, dx: number, dy: number, radius: number, feed: number): void;
  /** One step of the rule. */
  advance(): void;
  /** Paint the world, `blend` of the way from the step before to the latest. */
  draw(blend: number, seconds: number, view: View, look: Look): void;
  /** The world as bytes, as `write` takes them. */
  peek(): Promise<Uint8Array>;
  /** The picture at any size, as RGBA bytes from the top row down. */
  picture(width: number, height: number, view: View, look: Look): Promise<Uint8ClampedArray>;
  /** The canvas changed size (in device pixels). */
  resize(width: number, height: number): void;
}

/** The uniform block both backends upload, and the few ways the app changes it. */
export class Uniforms {
  readonly data = new Float32Array(SLOTS * 4);

  set(slot: number, a = 0, b = 0, c = 0, d = 0): void {
    this.data.set([a, b, c, d], slot * 4);
  }

  rule(rule: Rule): void {
    this.data[SLOT.sim * 4] = 1 / rule.T;
    this.data[SLOT.sim * 4 + 3] = rule.channels;
    this.set(SLOT.feed, 1, rule.channels > 1 ? 1 : 0, rule.channels > 2 ? 1 : 0);
    rule.kernels.forEach((k, i) => this.set(SLOT.p + i, k.m, k.s, k.h));
  }

  frame(blend: number, seconds: number, view: View, look: Look, width: number, height: number): void {
    this.data[SLOT.sim * 4 + 1] = blend;
    this.data[SLOT.sim * 4 + 2] = seconds % 64;
    this.set(SLOT.view, view.x, view.y, view.w, view.h);
    this.set(SLOT.screen, width, height, 1 / width, 1 / height);
    this.set(SLOT.look, look.relief, look.glow, look.growth, look.grain);
    for (let i = 0; i < INKS; i++) this.set(SLOT.ink + i, look.inks[i * 3], look.inks[i * 3 + 1], look.inks[i * 3 + 2]);
  }
}

/** The kernels as a texture: one quadrant per group of four kernels, side by side. */
export function kernelTexture(rule: Rule): { width: number; height: number; data: Float32Array } {
  const { n, weights } = quadrant(rule), side = n + 1, groups = Math.ceil(rule.kernels.length / 4);
  const data = new Float32Array(side * groups * side * 4);
  for (let g = 0; g < groups; g++) {
    for (let y = 0; y < side; y++) {
      for (let x = 0; x < side; x++) {
        const from = (y * side + x) * MAX_KERNELS + g * 4;
        data.set(weights.subarray(from, from + 4), (y * side * groups + g * side + x) * 4);
      }
    }
  }
  return { width: side * groups, height: side, data };
}
