// Holds both GPU paths to the CPU reference, and checks every creature of the gallery lives on
// them, in Chromium and in WebKit (the engine of every iPhone browser).
//   npm run test:gpu
import { chromium, webkit } from 'playwright';
import { createServer } from 'vite';

const server = await createServer({ server: { port: 0 }, logLevel: 'error' });
await server.listen();
const base = server.resolvedUrls.local[0];

const runs = [
  { engine: 'chromium', backend: 'webgpu', launch: () => chromium.launch({ channel: 'chromium', args: ['--enable-unsafe-webgpu', '--enable-gpu', '--use-angle=metal'] }) },
  { engine: 'chromium', backend: 'webgl2', launch: () => chromium.launch({ channel: 'chromium', args: ['--enable-gpu', '--use-angle=metal'] }) },
  { engine: 'webkit', backend: 'webgpu', launch: () => webkit.launch() },
  { engine: 'webkit', backend: 'webgl2', launch: () => webkit.launch() },
];

let failed = false;
for (const { engine, backend, launch } of runs) {
  const browser = await launch();
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error(`  page error: ${e.message}`));
  await page.goto(`${base}test/gpu.html?backend=${backend}`);
  const result = await page.waitForFunction(() => window.__gpu, null, { timeout: 300_000 }).then((h) => h.jsonValue());
  await browser.close();
  console.log(`${engine} ${backend}: ${result.ok ? 'agrees with the reference, every creature lives' : 'FAILED'}`);
  if (result.error) console.log(`  ${result.error}`);
  for (const line of result.lines) if (process.env.ALL || line.startsWith('FAIL')) console.log(`  ${line}`);
  failed ||= !result.ok;
}
await server.close();
process.exit(failed ? 1 : 0);
