import '@fontsource-variable/alegreya/wght.css';
import '@fontsource-variable/alegreya/wght-italic.css';
import '@fontsource/alegreya-sans/400.css';
import '@fontsource/alegreya-sans/500.css';
import './style.css';

import { rgb, SLIDES, slideOf, type Slide } from './catalogue.ts';
import { Dish } from './dish.ts';
import type { Look, View } from './gpu/backend.ts';
import { createBackend } from './gpu/index.ts';
import { decodeAll } from './lenia/cells.ts';
import { bump, shell, type Rule } from './lenia/model.ts';
import { genes, mutate, sameGenes, withGenes } from './lenia/mutate.ts';
import { ruleOf } from './lenia/species.ts';
import { Watcher, type Doing, type Sight } from './lenia/watch.ts';
import { ADDRESS, canShareFiles, CARD, paintCard, shareLink, sharePicture } from './share.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const track = (name: string, data?: Record<string, string | number>) => {
  try { (window as unknown as { umami?: { track: (n: string, d?: object) => void } }).umami?.track(name, data); } catch { /* counting visits must never break the page */ }
};

const query = new URLSearchParams(location.search);
const canvas = $<HTMLCanvasElement>('dish');
const backend = await createBackend(canvas, query.get('gpu'));
if (!backend) {
  $('unsupported').hidden = false;
  for (const el of document.querySelectorAll<HTMLElement>('.top, .bar, .hint')) el.hidden = true;
  throw new Error('no WebGPU and no WebGL2');
}
const dish = new Dish(backend);

// ---- What is in the dish ----

let slide: Slide = slideOf(query.get('s'));
let seed = parseInt(query.get('n') ?? '', 36) || Math.floor(Math.random() * 36 ** 4);
/** How many mutations in a row have lived. */
let variant = 0;
let watcher = new Watcher(1, 1, 13);
let sight: Sight | null = null;
let bytes: Uint8Array | null = null;
/** Goes up whenever the world is replaced, so a look that was on its way is thrown away. */
let epoch = 0;
/** A mutation on trial: what to go back to if it does not live. */
let trial: { rule: Rule; bytes: Uint8Array; until: number; mass: number } | null = null;
/** A line that stays on the label for a while, whatever the creature is doing. */
let notice: { text: string; until: number } | null = null;
let emptySince = 0, fullSince = 0;

const view: View = { x: 0.5, y: 0.5, w: 1, h: 1 };
const look: Look = { inks: new Array(24).fill(0), relief: 9, glow: 0.4, growth: 5, grain: 0.012 };
const WATER = ['#06202a', '#02080c', '#ffb347', '#ffffff'];

const now = () => dish.steps / dish.rule.T;
const say = (text: string, seconds = 5) => { notice = { text, until: performance.now() + seconds * 1000 }; render(); };

function start(rule?: Rule): void {
  dish.pace = slide.pace ?? 2.4;
  dish.start(slide.species, seed, innerWidth, innerHeight, rule, slide.most);
  watcher = new Watcher(dish.w, dish.h, dish.R);
  epoch++; sight = null; bytes = null; trial = null; emptySince = fullSince = 0;
  look.inks = [...slide.inks, ...WATER].flatMap(rgb);
  document.documentElement.style.setProperty('--pigment', slide.inks[0]);
  for (const el of document.querySelectorAll('#slides .slide')) el.setAttribute('aria-current', String((el as HTMLElement).dataset.id === slide.id));
  render();
  address();
}

/** Keep the address bar a link to what is in the dish. */
function address(): string {
  const mutated = !sameGenes(dish.rule, { ...ruleOf(slide.species), R: dish.R });
  const q = new URLSearchParams({ s: slide.id, n: seed.toString(36), ...(mutated ? { g: genes(dish.rule) } : {}) });
  for (const keep of ['gpu']) if (query.has(keep)) q.set(keep, query.get(keep)!);
  history.replaceState(null, '', `${location.pathname}?${q}`);
  q.delete('gpu');
  return `https://${ADDRESS}/?${q}`;
}

// ---- The label ----

const DOING: Record<Doing, string> = {
  gone: 'Gone', overgrowing: 'Overgrowing the dish', dissolving: 'Dissolving', dividing: 'A new one just broke away', merging: 'Two just joined',
  gliding: 'Gliding', circling: 'Swimming in circles', spinning: 'Spinning', pulsing: 'Pulsing', resting: 'Holding still',
};
const COUNT = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

function doingText(): string {
  if (!sight) return 'Waking up.';
  if (!sight.alive) return 'The dish is empty.';
  const event = sight.doing === 'dividing' || sight.doing === 'merging';
  return `${DOING[sight.doing]}. ${COUNT[sight.alive] ?? 'Many'} in the dish${event ? ' now' : ''}.`;
}
const variantText = () => (variant ? `variant ${variant}, never named` : '');
const numbersText = () => {
  const k = dish.rule.kernels, r = slide.species;
  return k.length === 1 ? `\u03bc ${k[0].m.toFixed(4)}  \u03c3 ${k[0].s.toFixed(4)}  R ${r.R}  T ${r.T}` : `${k.length} kernels, ${dish.rule.channels} channels  R ${r.R}  T ${r.T}`;
};

function render(): void {
  const text = notice && performance.now() < notice.until ? notice.text : doingText();
  if ($('name').textContent !== slide.species.name) $('name').textContent = slide.species.name;
  if ($('doing').textContent !== text) $('doing').textContent = text;
  $('variant').hidden = !variant;
  $('variant').textContent = variantText();
}

// ---- Looking at the dish a few times a second ----

let looking = false, lastLook = 0;
function lookAt(time: number): void {
  if (looking || time - lastLook < 240) return;
  looking = true; lastLook = time;
  const t = now(), then = epoch;
  backend!.peek().then((data) => {
    looking = false;
    if (then !== epoch) return;
    bytes = data;
    sight = watcher.see(data, t);
    judge(t);
    render();
  }, () => { looking = false; });
}

/** Decide what a look means for a mutation on trial, or for an empty dish. */
function judge(t: number): void {
  if (!sight) return;
  if (trial) {
    const died = !sight.alive || sight.mass < 0.3 * trial.mass, spread = sight.doing === 'overgrowing' || sight.mass > 3.5 * trial.mass;
    if (died || spread) {
      dish.tune(trial.rule);
      backend!.write(trial.bytes, true);
      watcher.forget(); trial = null;
      say(died ? 'The mutant dissolved. Back to the one that lived.' : 'The mutant overgrew. Back to the one that lived.', 6);
      track('mutate', { outcome: died ? 'dissolved' : 'overgrew', species: slide.id });
      ($('mutate') as HTMLButtonElement).disabled = false;
    } else if (t >= trial.until) {
      trial = null; variant++;
      say('It lives. Nobody has named this one.', 6);
      track('mutate', { outcome: 'lived', species: slide.id });
      ($('mutate') as HTMLButtonElement).disabled = false;
      address();
    }
    return;
  }
  // Nothing left, or nothing but overgrowth: wait a moment so the visitor sees it, then start over with the published creature.
  const time = performance.now(), full = sight.doing === 'overgrowing';
  emptySince = sight.alive ? 0 : emptySince || time;
  fullSince = full ? fullSince || time : 0;
  if ((emptySince && time - emptySince > 2500) || (fullSince && time - fullSince > 5000)) {
    seed = Math.floor(Math.random() * 36 ** 4); variant = 0;
    start();
    say(full ? 'The dish overgrew. Seeded again.' : 'The dish was empty. Seeded again.', 4);
  }
}

// ---- A hand in the dish ----

const tool = () => (document.querySelector<HTMLInputElement>('input[name=tool]:checked')?.value ?? 'stir') as 'stir' | 'feed' | 'seed';
const HINT = { stir: 'Drag to stir the water.', feed: 'Touch to drop food.', seed: 'Tap to set down another one.' };
const cell = (e: PointerEvent): [number, number] => [(view.x + (e.clientX / innerWidth - 0.5) * view.w) * dish.w, (view.y + (e.clientY / innerHeight - 0.5) * view.h) * dish.h];
const fingers = new Map<number, [number, number]>();
let touched = false;

function touch(e: PointerEvent, first: boolean): void {
  const [x, y] = cell(e), last = fingers.get(e.pointerId) ?? [x, y], R = dish.R;
  const dx = x - last[0], dy = y - last[1], moved = Math.hypot(dx, dy);
  const kind = tool();
  if (kind === 'stir' && moved > 0) {
    // Pull the cells along, never further than the finger went and never so far that they tear.
    const pull = Math.min(1, (0.5 * R) / moved);
    backend!.stroke(x, y, dx * pull, dy * pull, 0.55 * R, 0);
  } else if (kind === 'feed' && (first || moved > 0.25 * R)) {
    backend!.stroke(x, y, 0, 0, 0.2 * R, 0.45);
  } else if (kind === 'seed' && first) {
    dish.seed(x, y, Math.random() * Math.PI * 2, Math.random() < 0.5);
    watcher.forget();
    track('seed', { species: slide.id });
  } else return;
  fingers.set(e.pointerId, [x, y]);
  if (!touched) { touched = true; $('hint').dataset.gone = ''; track('touch', { tool: kind }); }
}
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, cell(e)); touch(e, true); });
canvas.addEventListener('pointermove', (e) => {
  if (!fingers.has(e.pointerId)) return;
  // A fast finger reports several places per frame; follow the last few so the stir keeps its path.
  const path = e.getCoalescedEvents?.() ?? [];
  for (const at of path.length ? path.slice(-4) : [e]) touch(at, false);
});
for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, (e) => fingers.delete((e as PointerEvent).pointerId));
for (const input of document.querySelectorAll<HTMLInputElement>('input[name=tool]')) {
  input.addEventListener('change', () => { $('hint').textContent = HINT[tool()]; delete $('hint').dataset.gone; touched = false; });
}

// ---- Mutate ----

$('mutate').addEventListener('click', () => {
  if (trial || !bytes || !sight?.alive) return;
  trial = { rule: dish.rule, bytes: bytes.slice(), until: now() + 14, mass: sight.mass };
  dish.tune(mutate(dish.rule, Math.random));
  ($('mutate') as HTMLButtonElement).disabled = true;
  say('Mutated. Watching whether it lives.', 30);
});

// ---- Sheets ----

const sheets = { box: $<HTMLDialogElement>('box-sheet'), how: $<HTMLDialogElement>('how-sheet'), share: $<HTMLDialogElement>('share-sheet') };
for (const sheet of Object.values(sheets)) {
  sheet.querySelector('[data-close]')!.addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });    // a tap on the backdrop
}

const ABYSS = rgb('#03090d');
/** A small picture of a creature, drawn from its published cells in its own colours. */
function thumb(c: HTMLCanvasElement, s: Slide): void {
  const cells = decodeAll(s.species.cells), size = 168, side = Math.max(cells.w, cells.h) * 1.25;
  c.width = c.height = size;
  const ctx = c.getContext('2d')!, image = ctx.createImageData(size, size), inks = s.inks.map(rgb), many = cells.data.length > 1;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cx = Math.floor((x / size - 0.5) * side + cells.w / 2), cy = Math.floor((y / size - 0.5) * side + cells.h / 2);
      const v = cx < 0 || cy < 0 || cx >= cells.w || cy >= cells.h ? [0, 0, 0] : cells.data.map((d) => d[cy * cells.w + cx]);
      const sum = Math.min(1, v.reduce((a, b) => a + b, 0)), i = (y * size + x) * 4;
      for (let k = 0; k < 3; k++) {
        const pigment = many ? (v[0] * inks[0][k] + v[1] * inks[1][k] + (v[2] ?? 0) * inks[2][k]) / Math.max(sum, 0.001)
          : sum < 0.5 ? inks[0][k] + (inks[1][k] - inks[0][k]) * sum * 2 : inks[1][k] + (inks[2][k] - inks[1][k]) * (sum * 2 - 1);
        image.data[i + k] = 255 * (ABYSS[k] + Math.min(1, sum * 1.6) * pigment);
      }
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
}

for (const s of SLIDES) {
  const item = document.createElement('li'), button = document.createElement('button'), picture = document.createElement('canvas'), text = document.createElement('span');
  button.className = 'slide'; button.dataset.id = s.id; button.style.setProperty('--slide-pigment', s.inks[0]);
  text.className = 'slide-text';
  text.innerHTML = '<span class="slide-name"></span><span class="slide-note"></span>';
  text.children[0].textContent = s.species.name; text.children[1].textContent = s.note;
  thumb(picture, s);
  button.append(picture, text); item.append(button); $('slides').append(item);
  button.addEventListener('click', () => {
    slide = s; variant = 0; seed = Math.floor(Math.random() * 36 ** 4);
    start();
    sheets.box.close();
    track('species', { species: s.id });
  });
}
$('label').addEventListener('click', () => { sheets.box.showModal(); sheets.box.querySelector<HTMLElement>('[aria-current=true]')?.scrollIntoView({ block: 'center' }); });

/** Draw a curve into one of the two plots of the explanation. */
function plot(c: HTMLCanvasElement, title: string, curves: number[][], lo: number, hi: number, marks: [number, string][]): void {
  const ctx = c.getContext('2d')!, { width: w, height: h } = c, left = 26, right = w - 18, top = 54, bottom = h - 48;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#e8ece6'; ctx.font = "italic 600 26px 'Alegreya Variable', serif"; ctx.textBaseline = 'alphabetic'; ctx.fillText(title, left, 36);
  const zero = bottom - ((0 - lo) / (hi - lo)) * (bottom - top);
  ctx.strokeStyle = 'rgba(232,236,230,0.3)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(left, zero); ctx.lineTo(right, zero); ctx.stroke();
  curves.forEach((curve, n) => {
    ctx.strokeStyle = slide.inks[curves.length > 1 ? n % 3 : 1]; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.globalAlpha = curves.length > 4 ? 0.7 : 1;
    ctx.beginPath();
    curve.forEach((v, i) => { const x = left + (i / (curve.length - 1)) * (right - left), y = bottom - ((v - lo) / (hi - lo)) * (bottom - top); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.stroke();
  });
  ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(232,236,230,0.85)'; ctx.font = "400 24px 'Alegreya Sans Figures', 'Alegreya Sans', sans-serif";
  for (const [at, text] of marks) { ctx.textAlign = at < 0.1 ? 'left' : at > 0.9 ? 'right' : 'center'; ctx.fillText(text, left + at * (right - left), h - 14); }
  ctx.textAlign = 'left';
}

$('how').addEventListener('click', () => {
  const rule = dish.rule, N = 160, top = Math.max(0.5, ...rule.kernels.map((k) => k.m + 4 * k.s));
  plot($('plot-kernel'), 'Kernel K', rule.kernels.map((k) => Array.from({ length: N }, (_, i) => shell(rule.core, k, 1, (i / (N - 1)) * 0.999))), 0, 1.15,
    [[0, 'the cell'], [1, `${slide.species.R} cells away`]]);
  plot($('plot-growth'), 'Growth G', rule.kernels.map((k) => Array.from({ length: N }, (_, i) => 2 * bump(rule.growth, (i / (N - 1)) * top, k.m, k.s) - 1)), -1.2, 1.2,
    [[0, 'sum 0'], [1, `sum ${top.toFixed(2)}`]]);
  $('plot-caption').textContent = rule.kernels.length === 1
    ? `${slide.species.name} as it is in the dish now: preferred sum \u03bc = ${rule.kernels[0].m.toFixed(4)}, tolerance \u03c3 = ${rule.kernels[0].s.toFixed(4)}, ${rule.T} steps per unit of time.`
    : `${slide.species.name} as it is in the dish now: ${rule.kernels.length} kernels over ${rule.channels} kinds of matter, ${rule.T} steps per unit of time.`;
  sheets.how.showModal();
  sheets.how.scrollTop = 0;
  track('how');
});

// ---- Share ----

const saves = !canShareFiles();
$('share-picture').textContent = saves ? 'Save picture' : 'Share picture';
if (!('share' in navigator && navigator.maxTouchPoints > 0)) $('share-link').textContent = 'Copy link';
const SHARE_NOTE = 'The link opens this creature with these numbers, laid out the same way.';

$('share').addEventListener('click', async () => {
  $('share-note').textContent = SHARE_NOTE;
  sheets.share.showModal();
  // As much of the dish as fits a tall picture, centred on the creature being followed; the dish wraps, so any centre works.
  const tall = Math.min(dish.h, (dish.w * CARD.height) / CARD.width), wide = (tall * CARD.width) / CARD.height;
  const centre = sight?.alive ? [sight.x / dish.w, sight.y / dish.h] : [0.5, 0.5];
  const pixels = await backend!.picture(CARD.width, CARD.height, { x: centre[0], y: centre[1], w: wide / dish.w, h: tall / dish.h }, { ...look, grain: 0.02 });
  await paintCard($<HTMLCanvasElement>('card'), pixels, { name: slide.species.name, variant: variantText(), doing: doingText(), numbers: numbersText(), pigment: slide.inks[0] });
  track('share-open', { species: slide.id });
});
$('share-picture').addEventListener('click', async () => {
  const done = await sharePicture($<HTMLCanvasElement>('card'), `${slide.id}-${seed.toString(36)}.jpg`, `${slide.species.name}, living mathematics`);
  if (done === 'saved') $('share-note').textContent = 'Picture saved.';
  if (done !== 'cancelled') track('share-picture', { species: slide.id, how: done });
});
$('share-link').addEventListener('click', async () => {
  const url = address(), done = await shareLink(url, `${slide.species.name}, living mathematics`);
  if (done === 'copied') $('share-note').textContent = 'Link copied.';
  if (done === 'shown') $('share-note').textContent = url;
  if (done !== 'cancelled') track('share-link', { species: slide.id, how: done });
});

// ---- The clock ----

let ratio = Math.min(devicePixelRatio, 2);
const fit = () => backend!.resize(Math.round(innerWidth * ratio), Math.round(innerHeight * ratio));
let resizing = 0, shape = `${innerWidth}x${innerHeight}`;
addEventListener('resize', () => {
  fit();
  clearTimeout(resizing);
  // A new window shape is a new dish; the same creature and numbers go back in.
  resizing = window.setTimeout(() => { if (shape !== `${innerWidth}x${innerHeight}`) { shape = `${innerWidth}x${innerHeight}`; start(dish.rule); } }, 250);
});

const state = { fps: 0, slow: 0 };
let last = performance.now(), frames = 0, since = last;
function tick(time: number): void {
  const dt = (time - last) / 1000;
  last = time;
  dish.frame(dt, view, look);
  lookAt(time);
  if (notice && time > notice.until) { notice = null; render(); }
  if (++frames === 60) {
    state.fps = 60000 / (time - since); since = time; frames = 0;
    // Too slow twice running: paint fewer pixels. The creatures stay as they are.
    state.slow = state.fps < 48 ? state.slow + 1 : 0;
    if (state.slow >= 2 && ratio > 1) { ratio = Math.max(1, ratio * 0.75); state.slow = 0; fit(); }
  }
  requestAnimationFrame(tick);
}

fit();
start(query.has('g') ? withGenes({ ...ruleOf(slide.species) }, query.get('g')!) : undefined);
variant = sameGenes(dish.rule, { ...ruleOf(slide.species), R: dish.R }) ? 0 : 1;
render();
requestAnimationFrame(tick);
Object.assign(window, { living: { dish, backend, state, get sight() { return sight; }, get slide() { return slide; } } });
