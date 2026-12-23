import { Dish } from './dish.ts';
import { createBackend } from './gpu/index.ts';
import type { Look } from './gpu/backend.ts';
import { PUBLISHED } from './lenia/species.ts';

const query = new URLSearchParams(location.search);
const canvas = document.getElementById('dish') as HTMLCanvasElement;
const backend = await createBackend(canvas, query.get('gpu'));
if (!backend) throw new Error('no WebGPU and no WebGL2');
const dish = new Dish(backend);

const look: Look = {
  inks: [0.1, 0.5, 0.55, 0.3, 0.85, 0.75, 0.95, 0.98, 0.8, 0.15, 0.6, 0.7, 0.02, 0.07, 0.1, 0.0, 0.015, 0.03, 1.0, 0.7, 0.3, 1, 1, 1],
  relief: 9, glow: 0.35, growth: 6, grain: 0.012,
};
const fit = () => {
  const ratio = Math.min(devicePixelRatio, 2);
  backend.resize(Math.round(innerWidth * ratio), Math.round(innerHeight * ratio));
  dish.start(PUBLISHED[query.get('s') ?? 'orbium'], Number(query.get('n') ?? 1), innerWidth, innerHeight);
};
fit();
addEventListener('resize', fit);

let last = performance.now(), frames = 0, since = last;
const state = { fps: 0 };
const tick = (now: number) => {
  dish.frame((now - last) / 1000, { x: 0.5, y: 0.5, w: 1, h: 1 }, look);
  last = now;
  if (++frames === 60) { state.fps = 60000 / (now - since); since = now; frames = 0; }
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
Object.assign(window, { living: { dish, backend, state } });
