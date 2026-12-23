import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decode, encode, resize, turn } from '../src/lenia/cells.ts';
import { bump, fractions, MAX_KERNELS, quadrant, shell } from '../src/lenia/model.ts';
import { emptyWorld, measure, place, step, type World } from '../src/lenia/reference.ts';
import { at, PUBLISHED, ruleOf } from '../src/lenia/species.ts';

const run = (world: World, rule: Parameters<typeof step>[1], steps: number) => {
  for (let i = 0; i < steps; i++) world = step(world, rule);
  return world;
};
/** Distance from a to b on a ring of the given size. */
const along = (a: number, b: number, size: number) => ((b - a + size * 1.5) % size) - size / 2;

test('the run-length format reads the way the reference program reads it', () => {
  // ch2val in LeniaND.py: "." 0, "A" 1, "X" 24, "pA" 25, "pX" 48, "qA" 49, "yO" 255.
  const { w, h, data } = decode('.AX$pApXqA$2.3yO!');
  assert.deepEqual([w, h], [5, 3]);
  assert.deepEqual([...data].map((v) => Math.round(v * 255)), [0, 1, 24, 0, 0, 25, 48, 49, 0, 0, 0, 0, 255, 255, 255]);
  assert.equal(encode(w, h, data), '.AX$pApXqA$2.3yO!');
  for (const p of Object.values(PUBLISHED)) {
    for (const rle of p.cells) { const c = decode(rle); assert.equal(encode(c.w, c.h, c.data), rle, p.name); }
  }
});

test('kernels and growth functions have the published shapes', () => {
  assert.deepEqual(fractions('1/2,1,2/3'), [0.5, 1, 2 / 3]);
  const k = { b: [1], m: 0.15, s: 0.015, h: 1, r: 1, c0: 0, c1: 0 };
  // One ring: zero at the centre and the rim, one half-way out.
  assert.equal(shell('poly', k, 13, 0), 0);
  assert.equal(shell('poly', k, 13, 6.5), 1);
  assert.equal(shell('poly', k, 13, 13), 0);
  assert.ok(Math.abs(shell('poly', k, 13, 3.25) - 0.75 ** 4) < 1e-12);
  assert.ok(Math.abs(shell('bell', k, 13, 6.5 + 13 * 0.15) - Math.exp(-0.5)) < 1e-12);
  // Three rings of different heights, each peaking in the middle of its third.
  const k3 = { ...k, b: [0.5, 1, 2 / 3] };
  assert.deepEqual([3, 9, 15].map((d) => shell('poly', k3, 18, d)), [0.5, 1, 2 / 3]);
  // Growth: 1 at the centre, 0 far away; the polynomial reaches 0 at three widths.
  assert.equal(bump('poly', 0.15, 0.15, 0.015), 1);
  assert.equal(bump('poly', 0.15 + 0.045, 0.15, 0.015), 0);
  assert.ok(Math.abs(bump('gauss', 0.165, 0.15, 0.015) - Math.exp(-0.5)) < 1e-12);
  // Every kernel sums to one over the whole disc.
  for (const p of Object.values(PUBLISHED)) {
    const rule = ruleOf(p), { n, weights } = quadrant(rule), side = n + 1;
    rule.kernels.forEach((_, ki) => {
      let sum = weights[ki];
      for (let dy = 0; dy <= n; dy++) for (let dx = 1; dx <= n; dx++) sum += 4 * weights[(dy * side + dx) * MAX_KERNELS + ki];
      assert.ok(Math.abs(sum - 1) < 1e-5, `${p.name} kernel ${ki} sums to ${sum}`);
    });
  }
});

test('Orbium matches the reference program step for step', () => {
  // The numbers are from numpy running the update of LeniaND.py (FFT convolution, polynomial
  // kernel and growth) on a 64 by 64 torus, Orbium placed with its corner at (20, 20).
  const { rule, cells } = at(PUBLISHED.orbium);
  let world = emptyWorld(64, 64, 1);
  place(world, cells, 20, 20);
  let done = 0;
  for (const [steps, mass, x, y] of ORBIUM_TRACE) {
    world = run(world, rule, steps - done); done = steps;
    const got = measure(world);
    assert.ok(Math.abs(got.mass - mass) < 1e-3 * mass, `mass after ${steps} steps: ${got.mass} for ${mass}`);
    assert.ok(Math.abs(along(x, got.x, 64)) < 0.01 && Math.abs(along(y, got.y, 64)) < 0.01, `place after ${steps} steps: ${got.x}, ${got.y} for ${x}, ${y}`);
  }
});

// steps, mass, centre x, centre y
const ORBIUM_TRACE: [number, number, number, number][] = [
  [0, 76.86275, 30.5400, 30.6425],
  [1, 74.94319, 30.8042, 31.2814],
  [10, 73.85439, 32.8906, 36.6900],
  [50, 73.41868, 42.0861, 59.9951],
  [150, 73.92025, 1.2732, 53.7812],
];

test('a creature survives being resized and turned', () => {
  // Seeded at any angle and at the phone's and the desktop's cell size, Orbium still glides.
  for (const [R, angle] of [[13, 0.65], [20, 2.4]]) {
    const { rule, cells } = at(PUBLISHED.orbium, R);
    let world = emptyWorld(5 * R, 5 * R, 1);
    place(world, turn(cells, angle), R, R);
    const before = measure(world);
    world = run(world, rule, 60);
    const mid = measure(world);
    world = run(world, rule, 60);
    const after = measure(world);
    assert.ok(after.mass > 0.8 * before.mass && after.mass < 1.25 * before.mass, `R ${R}: mass ${before.mass} became ${after.mass}`);
    const moved = Math.hypot(along(mid.x, after.x, world.w), along(mid.y, after.y, world.h)) / R;
    assert.ok(moved > 2 && moved < 4, `R ${R}: moved ${moved} radii in 6 time units`);
  }
  const big = resize({ w: 2, h: 1, data: [Float32Array.of(0, 1)] }, 2);
  assert.deepEqual([big.w, big.h], [4, 2]);
  assert.ok(big.data[0][0] < big.data[0][3]);
});
