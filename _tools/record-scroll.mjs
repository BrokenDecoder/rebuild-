import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const EXE = process.env.BROWSER_EXE;
const OUT = path.resolve('_video');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: EXE || undefined,
  args: [
    '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist', '--hide-scrollbars',
  ],
});

const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: OUT, size: { width: 1440, height: 900 } },
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
page.on('console', m => { if (m.type() === 'error') errs.push('c:' + m.text().slice(0, 200)); });

await page.goto('http://127.0.0.1:5175/', { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(6000);

// helper: smooth Lenis scroll to a position with a given duration
const glide = async (y, ms = 2200) => {
  await page.evaluate(({ y, ms }) => {
    if (globalThis.__lenis) globalThis.__lenis.scrollTo(y, { duration: ms / 1000 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  }, { y, ms });
  await page.waitForTimeout(ms + 400);
};

// the chapter heights measured earlier (cumulative scroll positions)
const stops = [0, 900, 1900, 3300, 5200, 7000, 8600, 10500, 12500, 14500, 17000,
               19500, 22000, 25000, 28000, 31000, 33500, 36000, 37962];

for (const y of stops) {
  await glide(y, 1900);
}

// interactions: pulsar question + secret word
await glide(13800, 1500);
try {
  const btn = page.getByRole('button', { name: /What is it saying/i });
  if (await btn.count()) { await btn.first().click(); await page.waitForTimeout(3500); }
} catch {}

await glide(37962, 1800);
await page.waitForTimeout(1200);

const video = page.video();
await ctx.close();
await browser.close();

const vpath = await video.path();
const finalPath = path.join(OUT, 'voidy-scroll.webm');
fs.copyFileSync(vpath, finalPath);
console.log('video:', finalPath);
console.log('bytes:', fs.statSync(finalPath).size);
console.log('errors:', errs.length ? errs.slice(0, 5) : 'none');
