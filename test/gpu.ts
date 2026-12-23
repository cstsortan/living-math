// Runs in a browser (see scripts/gpu-check.mjs): holds a GPU backend to the CPU reference, then
// lets every creature of the gallery live for a while at both cell sizes the app uses.

import { createBackend } from '../src/gpu/index.ts';
import { emptyWorld, measure, place, step, type World } from '../src/lenia/reference.ts';
import { at, PUBLISHED } from '../src/lenia/species.ts';

const query = new URLSearchParams(location.search);
const backend = await createBackend(document.getElementById('c') as HTMLCanvasElement, query.get('backend'));
const report: { ok: boolean; kind?: string; error?: string; lines: string[] } = { ok: true, lines: [] };

const toBytes = (world: World) => {
  const bytes = new Uint8Array(world.w * world.h * 4);
  world.a.forEach((a, c) => a.forEach((v, i) => { bytes[i * 4 + c] = Math.round(v * 255); }));
  return bytes;
};
const toWorld = (bytes: Uint8Array, w: number, h: number, channels: number) => {
  const world = emptyWorld(w, h, channels);
  world.a.forEach((a, c) => a.forEach((_, i) => { a[i] = bytes[i * 4 + c] / 255; }));
  return world;
};

try {
  if (!backend) throw new Error(`no ${query.get('backend')} here`);
  report.kind = backend.kind;

  // 1. Against the reference, from the same 8-bit start. Two steps only: the rule is chaotic, so
  // rounding (half-floats on the GPU, bytes on the way back) grows into real differences later,
  // while a wrong kernel, channel or growth function shows at once.
  for (const id of Object.keys(PUBLISHED)) {
    const { rule, cells } = at(PUBLISHED[id]), size = Math.max(64, Math.max(cells.w, cells.h) + 2 * rule.R + 4), steps = 2;
    let cpu = emptyWorld(size, size, rule.channels);
    place(cpu, cells, 8, 8);
    cpu = toWorld(toBytes(cpu), size, size, rule.channels);
    backend.world(size, size, rule);
    backend.write(toBytes(cpu), true);
    for (let i = 0; i < steps; i++) { cpu = step(cpu, rule); backend.advance(); }
    const gpu = toWorld(await backend.peek(), size, size, rule.channels);
    let worst = 0;
    cpu.a.forEach((a, c) => a.forEach((v, i) => { worst = Math.max(worst, Math.abs(v - gpu.a[c][i])); }));
    const ok = worst < 0.006 && measure(gpu).mass > 1;
    report.lines.push(`${ok ? 'ok  ' : 'FAIL'} ${id}: after ${steps} steps the worst cell differs by ${worst.toFixed(4)}`);
    report.ok &&= ok;
  }

  // 2. Every creature, at the phone's and the desktop's cell size, is still there much later.
  for (const [id, p] of Object.entries(PUBLISHED)) {
    for (const R of [13, 20]) {
      const { rule, cells } = at(p, R), size = Math.max(96, 2 * Math.max(cells.w, cells.h) + 4 * R);
      const world = emptyWorld(size, size, rule.channels);
      place(world, cells, Math.round((size - cells.w) / 2), Math.round((size - cells.h) / 2));
      const before = measure(world).mass, steps = 60 * rule.T;
      backend.world(size, size, rule);
      backend.write(toBytes(world), true);
      for (let i = 0; i < steps; i++) backend.advance();
      const after = measure(toWorld(await backend.peek(), size, size, rule.channels)).mass;
      const ok = after > 0.3 * before && after < 6 * before;
      report.lines.push(`${ok ? 'ok  ' : 'FAIL'} ${id} at R ${R}: mass ${before.toFixed(0)} became ${after.toFixed(0)} in ${steps} steps`);
      report.ok &&= ok;
    }
  }
} catch (error) {
  report.ok = false;
  report.error = String(error);
}
Object.assign(window, { __gpu: report });
