// Walks through every screen of the built app at phone sizes in real WebKit, and at desktop size
// in Chromium. On each screen: nothing overflows, every control is big enough to tap, no text is
// tiny. The picture and the link that leave the app are saved and checked, frame rates are
// measured, and a screenshot is kept of every screen.
//
//   npm run build && npm run check:mobile [-- <output folder>]

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, devices, webkit } from 'playwright';
import { preview } from 'vite';

const out = resolve(process.argv[2] ?? 'mobile-check-out');
mkdirSync(out, { recursive: true });

const phone = (width, height) => ({ ...devices['iPhone 14'], viewport: { width, height }, screen: { width, height } });
const PROFILES = [
  { name: 'iphone-14', engine: webkit, context: devices['iPhone 14'], extras: true },
  { name: 'iphone-14-webgl2', engine: webkit, context: devices['iPhone 14'], query: 'gpu=webgl2' },
  { name: '360x780', engine: webkit, context: phone(360, 780) },
  { name: '430x932', engine: webkit, context: phone(430, 932) },
  { name: 'landscape-844x390', engine: webkit, context: phone(844, 390) },
  {
    name: 'desktop-1440', engine: chromium, context: { viewport: { width: 1440, height: 900 } }, extras: true,
    launch: { channel: 'chromium', args: ['--enable-unsafe-webgpu', '--enable-gpu', '--use-angle=metal'] },
  },
];
const only = process.env.ONLY?.split(',');

/** Runs in the page: what is wrong with the screen as it stands. */
function audit() {
  const problems = [];
  const vw = innerWidth, vh = innerHeight;
  const dialog = document.querySelector('dialog[open]');
  const name = (el) => `<${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}> "${(el.textContent ?? '').trim().slice(0, 24)}"`;
  if (document.documentElement.scrollWidth > vw) problems.push(`the page is ${document.documentElement.scrollWidth}px wide in a ${vw}px window`);
  if (document.documentElement.scrollHeight > vh) problems.push(`the page is ${document.documentElement.scrollHeight}px tall in a ${vh}px window`);
  if (dialog) {
    const r = dialog.getBoundingClientRect();
    if (dialog.scrollWidth > dialog.clientWidth + 1) problems.push('the sheet scrolls sideways');
    if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) problems.push('the sheet reaches outside the window');
  }
  for (const el of (dialog ?? document.body).querySelectorAll('*')) {
    const style = getComputedStyle(el), r = el.getBoundingClientRect();
    if (style.visibility === 'hidden' || style.display === 'none' || !r.width || !r.height) continue;
    if (el.closest('.visually-hidden, [hidden], noscript') || (!dialog && el.closest('dialog'))) continue;
    if (r.left < -0.5 || r.right > vw + 0.5) problems.push(`${name(el)} sticks out sideways (${Math.round(r.left)} to ${Math.round(r.right)})`);
    if (!dialog && (r.top < -0.5 || r.bottom > vh + 0.5)) problems.push(`${name(el)} sticks out of the window (${Math.round(r.top)} to ${Math.round(r.bottom)})`);
    if (el.matches('button, .name, h2, .tools span, .slide-name') && el.scrollWidth > el.clientWidth + 1) problems.push(`${name(el)} does not fit its box`);
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (ownText && parseFloat(style.fontSize) < 15) problems.push(`${name(el)} is set in ${style.fontSize}`);
    if (el.matches('button, input, .prose a') && (r.width < 44 || r.height < 44) && !el.matches('.prose a')) problems.push(`${name(el)} is ${Math.round(r.width)} by ${Math.round(r.height)}, too small to tap`);
  }
  if (!dialog && !document.querySelector('.bar').hidden) {
    // The things on the glass must not run into each other.
    const box = (s) => document.querySelector(s).getBoundingClientRect();
    const hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
    for (const [a, b] of [['#label', '#how'], ['.tools', '#mutate'], ['#mutate', '#share'], ['#hint', '.bar'], ['#label', '#hint'], ['#label', '.bar']]) {
      if (box(a).width && hit(box(a), box(b))) problems.push(`${a} runs into ${b}`);
    }
  }
  return problems;
}

/** Runs in the page: is the card a picture of a creature with its label, and not a blank? */
function cardLooksRight() {
  const card = document.getElementById('card'), ctx = card.getContext('2d');
  const share = (x, y, w, h, test) => {
    const d = ctx.getImageData(Math.round(x * card.width), Math.round(y * card.height), Math.round(w * card.width), Math.round(h * card.height)).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (test(d[i], d[i + 1], d[i + 2])) n++;
    return n / (d.length / 4);
  };
  return {
    size: `${card.width}x${card.height}`,
    creature: share(0, 0.1, 1, 0.6, (r, g, b) => r + g + b > 330),              // something bright above the label
    paper: share(0.06, 0.7, 0.66, 0.17, (r, g, b) => r > 215 && g > 220 && b > 210),   // the label's paper
    ink: share(0.06, 0.7, 0.66, 0.17, (r, g, b) => r + g + b < 200 && b < 80),   // type on it
    water: share(0, 0, 1, 0.08, (r, g, b) => r + g + b < 150),                   // dark water at the top
  };
}

/** Width and height of a JPEG, from its frame header. */
function jpegSize(bytes) {
  for (let i = 2; i < bytes.length - 8;) {
    if (bytes[i] !== 0xff) throw new Error('not a JPEG');
    const marker = bytes[i + 1], length = bytes.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
    i += 2 + length;
  }
  throw new Error('no frame header');
}

const server = await preview({ preview: { port: 0 }, logLevel: 'error' });
const base = server.resolvedUrls.local[0];
const failures = [], rates = [], files = [], notes = [];

for (const profile of PROFILES) {
  if (only && !only.includes(profile.name)) continue;
  const browser = await profile.engine.launch(profile.launch);
  const context = await browser.newContext({ ...profile.context, acceptDownloads: true });
  await context.route(/umami/, (route) => route.abort());          // a check is not a visit
  // A stand-in for the phone's share sheet that keeps what it is handed. With ?noshare the
  // browser has no share sheet at all, and with ?nogpu no graphics.
  await context.addInitScript(() => {
    const flag = (name) => new URLSearchParams(location.search).has(name);
    window.__shared = [];
    const set = (key, value) => Object.defineProperty(navigator, key, { value, configurable: true });
    if (flag('noshare')) { delete Navigator.prototype.share; delete Navigator.prototype.canShare; set('maxTouchPoints', 0); } else {
      set('canShare', (data) => !!data);
      set('share', async (data) => { window.__shared.push(data); });
      set('maxTouchPoints', 5);
    }
    if (flag('nogpu')) { set('gpu', undefined); HTMLCanvasElement.prototype.getContext = () => null; }
  });
  const fail = (screen, problem) => { failures.push(`${profile.name} / ${screen}: ${problem}`); };
  const say = (text) => { console.log(`${profile.name}: ${text}`); notes.push(`${profile.name}: ${text}`); };

  const open = async (query) => {
    const page = await context.newPage();
    // Without graphics the app says so on the page and stops itself with this one error.
    page.on('pageerror', (e) => { if (!(/nogpu/.test(query ?? '') && /no WebGPU and no WebGL2/.test(e.message))) fail('page', `error: ${e.message}`); });
    page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|blocked|Failed to load resource/.test(m.text())) fail('console', m.text()); });
    await page.goto(`${base}?${[profile.query, query].filter(Boolean).join('&')}`);
    await page.evaluate(() => document.fonts.ready);
    return page;
  };
  const shot = async (page, screen) => {
    await page.screenshot({ path: join(out, `${profile.name}--${screen}.png`) });
    for (const problem of await page.evaluate(audit)) fail(screen, problem);
  };
  const living = (page) => page.evaluate(() => ({
    kind: window.living.backend.kind, fps: window.living.state.fps, steps: window.living.dish.steps, sight: window.living.sight,
    world: `${window.living.dish.w}x${window.living.dish.h}`, R: window.living.dish.R,
    name: document.getElementById('name').textContent, doing: document.getElementById('doing').textContent,
  }));
  /** Frames per second over a few seconds of the dish running with nothing in the way. */
  const rate = async (page, screen) => {
    const sample = async () => {
      const seen = [];
      for (let i = 0; i < 5; i++) { await page.waitForTimeout(1050); seen.push((await living(page)).fps); }
      return seen;
    };
    // Whatever else the machine is doing shows up here, so a low reading is taken once more before it counts.
    let seen = await sample();
    if (Math.min(...seen) < 50) seen = await sample();
    const state = await living(page);
    rates.push(`${profile.name.padEnd(18)} ${screen.padEnd(14)} ${state.kind.padEnd(7)} world ${state.world.padEnd(8)} R ${state.R}  ${Math.round(Math.min(...seen))} to ${Math.round(Math.max(...seen))} fps`);
    if (Math.min(...seen) < 50) fail(screen, `only ${Math.round(Math.min(...seen))} frames per second`);
  };
  /** Take the last thing handed to the stand-in share sheet out of the page. */
  const takeShared = async (page) => page.evaluate(async () => {
    const data = window.__shared.pop();
    if (!data) return null;
    const file = data.files?.[0];
    if (!file) return { url: data.url, text: data.text };
    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return { name: file.name, type: file.type, base64: btoa(binary) };
  });
  const keep = (screen, name, bytes, type) => {
    writeFileSync(join(out, `${profile.name}--${name}`), bytes);
    const [w, h] = jpegSize(bytes);
    if (w !== 1080 || h !== 1920) fail(screen, `${name} is ${w}x${h}, not 1080x1920`);
    if (bytes.length < 40_000 || bytes.length > 4_000_000) fail(screen, `${name} is ${bytes.length} bytes`);
    files.push(`${profile.name}--${name}: ${type}, ${Math.round(bytes.length / 1024)} KB, ${w}x${h}`);
  };
  const card = async (page, screen) => {
    await page.waitForFunction(() => !document.getElementById('share-picture').disabled, null, { timeout: 15_000 }).catch(() => fail(screen, 'the picture never arrived'));
    await page.waitForTimeout(300);
    const look = await page.evaluate(cardLooksRight);
    if (look.size !== '1080x1920' || look.creature < 0.002 || look.paper < 0.25 || look.ink < 0.01 || look.water < 0.6) fail(screen, `the card looks wrong: ${JSON.stringify(look)}`);
    await shot(page, screen);
  };
  /** Drag across the dish with a held pointer, the way a finger does. */
  const drag = async (page, from, to) => {
    await page.mouse.move(...from); await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(from[0] + ((to[0] - from[0]) * i) / 12, from[1] + ((to[1] - from[1]) * i) / 12);
    await page.mouse.up();
  };
  const look = async (page) => { await page.waitForTimeout(700); return (await living(page)).sight; };

  // 1. The dish as it opens: a creature, its name, what it is doing, and a steady frame rate.
  let page = await open('s=orbium&n=3');
  await page.waitForFunction(() => window.living?.sight?.alive > 0, null, { timeout: 20_000 });
  await page.waitForTimeout(1500);
  await shot(page, 'dish');
  let state = await living(page);
  if (state.name !== 'Orbium unicaudatus') fail('dish', `the name is "${state.name}"`);
  if (!/^[A-Z][^.]+\. \w+ in the dish( now)?\.$/.test(state.doing)) fail('dish', `the label says "${state.doing}"`);
  if (profile.query?.includes('webgl2') && state.kind !== 'webgl2') fail('dish', `asked for WebGL2, got ${state.kind}`);
  await rate(page, 'dish');
  const { width, height } = page.viewportSize();

  // 2. A hand in the dish: seed, feed, stir. The seed goes down half a dish away from the creature
  // being followed, so that it lands on open water. Another creature may be gliding through just
  // there, and a seed set down on a creature does not add one: then a second seed goes down, a
  // quarter of a dish from the first.
  await page.locator('.tools label', { hasText: 'Seed' }).click();
  let calm, after;
  for (const away of [0.5, 0.25]) {
    calm = await living(page);
    const cells = calm.world.split('x').map(Number);
    const spot = [width * ((calm.sight.x / cells[0] + away) % 1), height * (0.3 + 0.4 * ((calm.sight.y / cells[1] + away) % 1))];
    if (profile.context.hasTouch) await page.touchscreen.tap(...spot); else await page.mouse.click(...spot);
    after = (await look(page)).mass;
    if (after > calm.sight.mass * 1.1) break;
  }
  if (!(after > calm.sight.mass * 1.1)) fail('seed', `seeding did not add a creature (${calm.sight.mass.toFixed(0)} to ${after.toFixed(0)})`);
  await shot(page, 'seed');
  await page.locator('.tools label', { hasText: 'Feed' }).click();
  // Food on open water dissolves within a second, as the rule says it must: weigh the dish while it falls.
  const before = (await look(page)).mass;
  after = 0;
  await page.mouse.move(width * 0.25, height * 0.5); await page.mouse.down();
  for (let i = 1; i <= 24; i++) {
    await page.mouse.move(width * (0.25 + 0.02 * i), height * (0.5 + 0.004 * i));
    await page.waitForTimeout(60);
    after = Math.max(after, (await living(page)).sight.mass);
    if (i === 16) await shot(page, 'feed');
  }
  await page.mouse.up();
  if (!(after > before * 1.05)) fail('feed', `feeding did not add matter (${before.toFixed(0)} to ${after.toFixed(0)})`);
  await page.locator('.tools label', { hasText: 'Stir' }).click();
  await drag(page, [width * 0.2, height * 0.3], [width * 0.8, height * 0.6]);
  await page.waitForTimeout(400);
  await shot(page, 'stir');
  if (await page.evaluate(() => !('gone' in document.getElementById('hint').dataset))) fail('stir', 'the hint is still there after a touch');

  // 3. The slide box, top and bottom, and another creature out of it.
  await page.click('#label');
  await page.waitForTimeout(500);
  const slides = await page.locator('#slides .slide').count();
  await page.evaluate(() => { document.getElementById('box-sheet').scrollTop = 0; });
  await shot(page, 'box-top');
  await page.evaluate(() => { const d = document.getElementById('box-sheet'); d.scrollTop = d.scrollHeight; });
  await page.waitForTimeout(200);
  await shot(page, 'box-end');
  await page.locator('#slides .slide', { hasText: 'Smooth glider gun' }).click();
  await page.waitForFunction(() => window.living.slide.id === 'emitter' && window.living.sight?.alive > 0, null, { timeout: 10_000 });
  if (await page.isVisible('#box-sheet')) fail('chosen', 'the slide box stayed open');
  if (!page.url().includes('s=emitter')) fail('chosen', `the address does not name the creature: ${page.url()}`);
  await page.waitForTimeout(6000);
  await shot(page, 'chosen-gun');
  await rate(page, 'three-channel');

  // 4. Mutate, on Orbium: the verdict comes, and a mutant that lives gets its numbers into the address.
  await page.click('#label');
  await page.locator('#slides .slide', { hasText: 'Orbium unicaudatus' }).click();
  await page.waitForFunction(() => window.living.slide.id === 'orbium' && window.living.sight?.alive > 0);
  await page.waitForTimeout(1500);
  const verdicts = [];
  for (let i = 0; i < 6 && !verdicts.includes('lived'); i++) {
    await page.waitForFunction(() => !document.getElementById('mutate').disabled && window.living.sight?.alive > 0, null, { timeout: 30_000 });
    await page.click('#mutate');
    if (i === 0) { await page.waitForTimeout(900); await shot(page, 'mutate-trial'); }
    await page.waitForFunction(() => !document.getElementById('mutate').disabled, null, { timeout: 60_000 });
    const said = await page.textContent('#doing');
    verdicts.push(/^It lives/.test(said) ? 'lived' : /dissolved/.test(said) ? 'dissolved' : /overgrew/.test(said) ? 'overgrew' : `"${said}"`);
    if (verdicts.at(-1).startsWith('"')) fail('mutate', `after a mutation the label says ${verdicts.at(-1)}`);
  }
  await shot(page, 'mutate-verdict');
  say(`mutations: ${verdicts.join(', ')}`);
  const lived = verdicts.includes('lived');
  if (lived && !(page.url().includes('g=') && await page.isVisible('#variant'))) fail('mutate', 'a living mutant is not in the address or on the label');

  // 5. Share: the picture and the link.
  await page.click('#share');
  await card(page, 'share');
  await page.click('#share-picture');
  await page.waitForFunction(() => window.__shared.length > 0, null, { timeout: 5000 }).catch(() => fail('share', 'nothing reached the share sheet'));
  const picture = await takeShared(page);
  if (picture?.base64) keep('share', 'picture.jpg', Buffer.from(picture.base64, 'base64'), picture.type);
  await page.click('#share-link');
  await page.waitForTimeout(300);
  const link = await takeShared(page);
  if (!link?.url || !/^https:\/\/living-math\.tsortanidis\.app\/\?s=orbium&n=[0-9a-z]+(&g=[0-9a-z]+-[0-9a-z]+)?$/.test(link.url)) fail('share-link', `the link is ${JSON.stringify(link)}`);
  else if (lived !== link.url.includes('g=')) fail('share-link', `the link ${lived ? 'lacks' : 'has'} the mutant's numbers: ${link.url}`);
  await page.click('#share-sheet [data-close]');

  // 6. How it works, top and bottom.
  await page.click('#how');
  await page.waitForTimeout(500);
  await shot(page, 'how-top');
  await page.evaluate(() => { const d = document.getElementById('how-sheet'); d.scrollTop = Math.round(d.scrollHeight * 0.42); });
  await page.waitForTimeout(200);
  await shot(page, 'how-middle');
  await page.evaluate(() => { const d = document.getElementById('how-sheet'); d.scrollTop = d.scrollHeight; });
  await page.waitForTimeout(200);
  await shot(page, 'how-end');
  await page.keyboard.press('Escape');
  if (await page.isVisible('#how-sheet')) fail('how-end', 'Escape did not close the sheet');
  await page.close();

  if (profile.extras) {
    // 7. Every creature of the slide box, a few seconds each: alive, named, and on the label.
    page = await open('s=orbium&n=5');
    await page.waitForFunction(() => window.living?.sight);
    for (let i = 0; i < slides; i++) {
      await page.click('#label');
      await page.locator('#slides .slide').nth(i).click();
      await page.waitForFunction(() => window.living.sight?.alive > 0, null, { timeout: 10_000 }).catch(() => {});
      await page.waitForTimeout(3500);
      state = await living(page);
      if (!state.sight?.alive) fail('gallery', `${state.name} is not alive after a few seconds`);
      await shot(page, `gallery-${String(i + 1).padStart(2, '0')}-${await page.evaluate(() => window.living.slide.id)}`);
    }
    await page.close();

    // 8. A shared link opens the same creature laid out the same way. A mutant is grown again from
    // the published creature; the label says so while it happens, and says so if it does not take.
    if (link?.url) {
      const query = new URL(link.url).search.slice(1);
      page = await open(`${query}&noshare`);
      await page.waitForFunction(() => window.living?.sight?.alive > 0, null, { timeout: 20_000 }).catch(() => fail('shared-link', 'nothing alive behind the link'));
      await page.waitForTimeout(1500);
      await shot(page, 'shared-link');
      if (lived && !/^Growing into the mutant/.test(await page.textContent('#doing'))) fail('shared-link', `the label says "${await page.textContent('#doing')}" while the mutant grows`);
      await page.waitForFunction(() => !document.getElementById('mutate').disabled, null, { timeout: 90_000 }).catch(() => fail('shared-link', 'the mutant never finished growing'));
      const said = await page.textContent('#doing');
      const there = new URL(page.url()).searchParams, here = new URLSearchParams(query);
      if (/did not take/.test(said)) {
        say('the linked mutant did not take here, and the app said so');
        if (there.has('g') || await page.isVisible('#variant')) fail('shared-link', 'the mutant did not take, but the address or the label still claims it');
      } else {
        if (lived) say('the linked mutant grew again');
        for (const key of ['s', 'n', 'g']) if (there.get(key) !== here.get(key)) fail('shared-link', `${key} was ${here.get(key)} in the link and is ${there.get(key)} in the page`);
        if (lived !== await page.isVisible('#variant')) fail('shared-link', 'the label is wrong about this being a variant');
      }
      await shot(page, 'shared-link-grown');
      await page.waitForFunction(() => window.living.sight?.alive > 0, null, { timeout: 20_000 }).catch(() => fail('shared-link', 'nothing alive after the link settled'));

      // 9. No share sheet in this browser: the picture is saved, the link is copied.
      await page.click('#share');
      await card(page, 'save');
      if (await page.textContent('#share-picture') !== 'Save picture') fail('save', 'the button does not say Save picture');
      const [download] = await Promise.all([page.waitForEvent('download'), page.click('#share-picture')]);
      const path = join(out, `${profile.name}--saved.jpg`);
      await download.saveAs(path);
      keep('save', 'saved.jpg', readFileSync(path), download.suggestedFilename());
      await page.click('#share-link');
      await page.waitForTimeout(400);
      await shot(page, 'save-link-copied');
      if (!/copied|\?s=/.test(await page.textContent('#share-note'))) fail('save-link-copied', `after Copy link the note says "${await page.textContent('#share-note')}"`);
      await page.close();
    }

    // 10. No graphics at all: the page says so.
    page = await open('nogpu');
    await page.waitForSelector('#unsupported:not([hidden])');
    await shot(page, 'unsupported');
    await page.close();
  }
  await browser.close();
  say('done');
}
await server.close();

const report = [`Frames per second\n${rates.join('\n')}`, `Files that left the app\n${files.join('\n')}`, `Notes\n${notes.join('\n')}`,
  failures.length ? `${failures.length} problems\n${failures.join('\n')}` : 'No overflow, no small targets, no tiny text, on any screen.'].join('\n\n');
writeFileSync(join(out, 'check.log'), `${report}\n`);
console.log(`\n${report}\n\nScreenshots and files are in ${out}`);
process.exit(failures.length ? 1 : 0);
