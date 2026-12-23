// The dish: a world of cells on the GPU, seeded with creatures, stepped by the clock.

import type { Backend, Look, View } from './gpu/backend.ts';
import { decodeAll, resize, turn, type Cells } from './lenia/cells.ts';
import type { Rule } from './lenia/model.ts';
import { ruleOf, type Published } from './lenia/species.ts';

/** A small seeded random number generator (mulberry32): the same seed lays out the same world. */
export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How big the world is for a window: the kernel radius in cells, and the size in cells. */
export function layout(width: number, height: number): { R: number; w: number; h: number } {
  // A kernel radius is this many CSS pixels: a creature is about one and a half across, so on a
  // phone a handful fit side by side. Big screens show more of them, up to what a GPU can carry.
  const radius = Math.max(Math.min(84, Math.max(44, Math.min(width, height) / 6.5)), Math.sqrt((width * height) / 220));
  // Small screens get the published cell size of the classic species; big ones a finer grid.
  const R = radius <= 64 ? 13 : 20;
  return { R, w: Math.round((width / radius) * R), h: Math.round((height / radius) * R) };
}

export class Dish {
  w = 0;
  h = 0;
  R = 13;
  rule!: Rule;
  species!: Published;
  /** Time units of the rule per second of the clock. */
  pace = 2.4;
  /** Steps taken, and the fraction of the way to the next one. */
  steps = 0;
  private blend = 0;
  private body!: Cells;
  private seconds = 0;
  readonly backend: Backend;

  constructor(backend: Backend) { this.backend = backend; }

  /** A fresh world for a window of this size (CSS pixels), with at most `most` creatures in it. */
  start(species: Published, seed: number, width: number, height: number, rule?: Rule, most = 7): void {
    const { R, w, h } = layout(width, height);
    this.species = species; this.R = R; this.w = w; this.h = h;
    this.rule = { ...(rule ?? ruleOf(species)), R };
    this.body = resize(decodeAll(species.cells), R / species.R);
    this.backend.world(w, h, this.rule);
    this.steps = 0; this.blend = 0;

    // Scatter creatures: as many as have room, each turned its own way.
    const rnd = random(seed), bytes = new Uint8Array(w * h * 4);
    const room = Math.max(this.body.w, this.body.h) * 1.9 + R;
    const count = Math.max(1, Math.min(most, Math.round((w * h) / (room * room * 2.2))));
    const placed: [number, number][] = [];
    for (let tries = 0; placed.length < count && tries < 200; tries++) {
      const x = rnd() * w, y = rnd() * h;
      const apart = (a: number, b: number, size: number) => Math.abs(((a - b + size * 1.5) % size) - size / 2);
      if (placed.some(([px, py]) => Math.hypot(apart(x, px, w), apart(y, py, h)) < room)) continue;
      placed.push([x, y]);
      this.stamp(bytes, turn(this.body, rnd() * Math.PI * 2, rnd() < 0.5), x, y);
    }
    this.backend.write(bytes, true);
  }

  /** Draw a creature into a byte image of the world, centred on (x, y). */
  private stamp(bytes: Uint8Array, cells: Cells, x: number, y: number): void {
    const { w, h } = this, x0 = Math.round(x - cells.w / 2), y0 = Math.round(y - cells.h / 2);
    cells.data.forEach((d, c) => {
      for (let j = 0; j < cells.h; j++) {
        for (let i = 0; i < cells.w; i++) {
          const at = ((((y0 + j) % h) + h) % h * w + ((((x0 + i) % w) + w) % w)) * 4 + c;
          bytes[at] = Math.max(bytes[at], Math.round(d[j * cells.w + i] * 255));
        }
      }
    });
  }

  /** Put one more creature at (x, y) cells, turned by angle. */
  seed(x: number, y: number, angle: number, flip: boolean): void {
    const bytes = new Uint8Array(this.w * this.h * 4);
    this.stamp(bytes, turn(this.body, angle, flip), x, y);
    this.backend.write(bytes, false);
  }

  /** New numbers for the rule, same creatures. */
  tune(rule: Rule): void {
    this.rule = { ...rule, R: this.R };
    this.backend.tune(this.rule);
  }

  /** Move the clock on by dt seconds and paint. At most one step a frame: a slow GPU slows time, not the picture. */
  frame(dt: number, view: View, look: Look, running = true): void {
    this.seconds += dt;
    if (running) this.blend += Math.min(dt, 0.05) * this.pace * this.rule.T;
    if (this.blend >= 1) {
      this.backend.advance();
      this.steps++;
      this.blend = Math.min(this.blend - 1, 1);
    }
    this.backend.draw(Math.min(this.blend, 1), this.seconds, view, look);
  }
}
