import { chromium } from 'playwright';
import fs from 'node:fs';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto('https://nousai.site/team/voidy', { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(6000);

const dump = await page.evaluate(() => {
  const out = { modules: {}, moduleCount: 0, chunkPushEntries: 0, keys: [] };
  const T = globalThis.TURBOPACK;
  if (!T) return { error: 'no TURBOPACK' };
  out.keys = Object.keys(T).slice(0, 40);
  // runtime keeps module factories in a map; find it by shape
  const seen = new Map();
  function scan(obj, depth, path) {
    if (depth > 3 || !obj) return;
    if (obj instanceof Map) {
      for (const [k, v] of obj) {
        if (typeof k === 'number' && typeof v === 'function') {
          const src = Function.prototype.toString.call(v);
          seen.set(k, { id: k, src, path });
        }
      }
    }
    try {
      for (const k of Object.keys(obj)) {
        const v = obj[k];
        if (v && (typeof v === 'object' || typeof v === 'function')) scan(v, depth + 1, path + '.' + k);
      }
    } catch {}
  }
  scan(T, 0, 'T');
  out.moduleCount = seen.size;
  out.modules = Object.fromEntries([...seen].map(([k, v]) => [k, { bytes: v.src.length, path: v.path }]));
  out.samples = [...seen].slice(0, 5).map(([k, v]) => ({ id: k, head: v.src.slice(0, 100) }));
  return out;
});
fs.writeFileSync('_registry.json', JSON.stringify(dump, null, 2));
console.log('moduleCount', dump.moduleCount);
console.log('keys', JSON.stringify(dump.keys));
console.log('samples', JSON.stringify(dump.samples, null, 1));

// also collect every chunk the runtime tried to fetch by watching for future hits
await browser.close();
