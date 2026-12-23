import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Dish, random } from '../src/dish.ts';
import type { Backend } from '../src/gpu/backend.ts';
import { genes, mutate, sameGenes, withGenes } from '../src/lenia/mutate.ts';
import { emptyWorld, place, step, type World } from '../src/lenia/reference.ts';
import { at, PUBLISHED, ruleOf } from '../src/lenia/species.ts';
import { Watcher } from '../src/lenia/watch.ts';

const toBytes = (world: World) => {
  const bytes = new Uint8Array(world.w * world.h * 4);
  world.a.forEach((a, c) => a.forEach((v, i) => { bytes[i * 4 + c] = Math.round(v * 255); }));
  return bytes;
};

test('the watcher sees Orbium glide, and an empty dish as gone', () => {
  const { rule, cells } = at(PUBLISHED.orbium);
  let world = emptyWorld(72, 72, 1);
  place(world, cells, 4, 60);           // across the corner: one creature, not four pieces
  const watcher = new Watcher(72, 72, rule.R);
  let sight = watcher.see(toBytes(world), 0);
  assert.equal(sight.alive, 1);
  for (let i = 1; i <= 90; i++) {
    world = step(world, rule);
    if (i % 6 === 0) sight = watcher.see(toBytes(world), i / rule.T);
  }
  assert.equal(sight.alive, 1);
  assert.equal(sight.doing, 'gliding');
  // The species list's own figure for Orbium is about half a radius per unit of time.
  assert.ok(Math.abs(sight.speed - 0.48) < 0.06, `speed ${sight.speed}`);
  assert.equal(new Watcher(72, 72, 13).see(new Uint8Array(72 * 72 * 4), 0).doing, 'gone');
});

test('the watcher counts bodies and notices a spin', () => {
  // Two five-armed stars drawn by hand; one of them turns between looks.
  const w = 120, h = 80, watcher = new Watcher(w, h, 13);
  const star = (bytes: Uint8Array, cx: number, cy: number, turn: number) => {
    for (let y = -14; y <= 14; y++) for (let x = -14; x <= 14; x++) {
      const r = Math.hypot(x, y), reach = 9 + 4 * Math.cos(5 * (Math.atan2(y, x) - turn));
      if (r < reach) bytes[(((cy + y + h) % h) * w + ((cx + x + w) % w)) * 4] = 200;
    }
  };
  let sight = watcher.see(new Uint8Array(w * h * 4), 0);
  for (let i = 0; i < 10; i++) {
    const bytes = new Uint8Array(w * h * 4);
    star(bytes, 30, 40, i * 0.05); star(bytes, 90, 40, 0);
    sight = watcher.see(bytes, i);
  }
  assert.equal(sight.alive, 2);
  assert.equal(sight.doing, 'spinning');
  assert.ok(Math.abs(sight.spin - 0.05 / (2 * Math.PI)) < 0.002, `spin ${sight.spin}`);
});

test('a dish that is half matter from edge to edge is overgrown, whatever shape the matter takes', () => {
  // What creatures set down on top of each other can settle into: stripes over half the dish, standing still.
  const w = 84, h = 150, bytes = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (Math.floor(x / 6) % 2 === 0) bytes[(y * w + x) * 4] = 128;
  assert.equal(new Watcher(w, h, 13).see(bytes, 0).doing, 'overgrowing');
});

test('mutations are small, and survive a trip through a link', () => {
  const rule = ruleOf(PUBLISHED.aquarium), rnd = random(7);
  let mutant = rule;
  for (let i = 0; i < 5; i++) mutant = mutate(mutant, rnd);
  mutant.kernels.forEach((k, i) => {
    assert.ok(Math.abs(Math.log(k.m / rule.kernels[i].m)) < 0.5 && Math.abs(Math.log(k.s / rule.kernels[i].s)) < 0.5);
    assert.notEqual(k.m, rule.kernels[i].m);
  });
  const back = withGenes(rule, genes(mutant));
  assert.ok(sameGenes(back, mutant) && !sameGenes(back, rule));
  back.kernels.forEach((k, i) => assert.ok(Math.abs(k.m - mutant.kernels[i].m) < 1e-5 && Math.abs(k.s - mutant.kernels[i].s) < 1e-5));
  // Text that is not genes changes nothing.
  for (const junk of ['', 'zzzz', '1-1', genes(mutant).replace(/^[^-]+/, 'zzzzzz'), `${genes(mutant)}.1-1`]) {
    assert.ok(sameGenes(withGenes(rule, junk), rule), junk);
  }
});

test('a link lays out the same dish: same seed, same cells; another seed, other cells', () => {
  const laid = (seed: number) => {
    let bytes: Uint8Array = new Uint8Array(0);
    const backend = { world() {}, write(b: Uint8Array) { bytes = b; } } as unknown as Backend;
    new Dish(backend).start(PUBLISHED.orbium, seed, 390, 844);
    return bytes;
  };
  const a = laid(12345);
  assert.ok(a.some((v) => v > 0), 'nothing was laid out');
  assert.deepEqual(laid(12345), a);
  assert.notDeepEqual(laid(54321), a);
});
