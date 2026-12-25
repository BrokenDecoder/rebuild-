import { chromium } from 'playwright';
import fs from 'node:fs';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const logs = [];
page.on('console', m => logs.push({ type: m.type(), text: m.text().slice(0, 500) }));
page.on('pageerror', e => logs.push({ type: 'pageerror', text: String(e).slice(0, 600) }));
page.on('requestfailed', r => logs.push({ type: 'requestfailed', text: r.url() + ' :: ' + r.failure()?.errorText }));
await page.goto('http://127.0.0.1:5175/', { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(7000);
const st = await page.evaluate(() => ({
  boot: document.documentElement.dataset.boot,
  status: document.getElementById('boot-status')?.textContent,
  bodyText: (document.body.innerText || '').slice(0, 200),
  rootChildren: document.getElementById('root')?.children.length,
  canvases: document.querySelectorAll('canvas').length,
  scrollH: document.body.scrollHeight,
  sections: document.querySelectorAll('section[data-chapter]').length,
}));
await page.screenshot({ path: '_shot-rebuilt.png' });
console.log(JSON.stringify(st, null, 2));
console.log('--- logs ---');
for (const l of logs) console.log(l.type + ': ' + l.text.slice(0, 300));
await browser.close();
