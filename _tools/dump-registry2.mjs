import { chromium } from 'playwright';
import fs from 'node:fs';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => {
  // capture every chunk push so we can read the real factories
  window.__chunks = [];
  const origPush = Array.prototype.push;
  Object.defineProperty(globalThis, 'TURBOPACK', {
    configurable: true,
    set(v) { this.__T = v; },
    get() {
      const self = this;
      if (!self.__TPROXY) {
        self.__TPROXY = new Proxy([], {
          get(t, p) {
            if (p === 'push') return (...args) => { window.__chunks.push(args); return origPush.apply(t, args); };
            if (p === 'length') return t.length;
            const v = t[p];
            return typeof v === 'function' ? v.bind(t) : v;
          },
          set(t,p,v){ t[p]=v; return true; }
        });
      }
      return self.__TPROXY;
    }
  });
});
const page = await ctx.newPage();
await page.goto('https://nousai.site/team/voidy', { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(7000);
const res = await page.evaluate(() => {
  const chunks = window.__chunks || [];
  const mods = {};
  let total = 0;
  for (const arg of chunks) {
    const arr = arg[0];
    if (!Array.isArray(arr)) continue;
    for (let i = 1; i < arr.length; i++) {
      if (typeof arr[i] === 'number' && typeof arr[i+1] === 'function') {
        const src = Function.prototype.toString.call(arr[i+1]);
        mods[arr[i]] = { bytes: src.length, head: src.slice(0, 120) };
        total++;
        i++;
      }
    }
  }
  return { chunkCount: chunks.length, moduleCount: total, ids: Object.keys(mods).slice(0, 80),
           missing: [249964,563675,563801,660572,713041,912365,271645,843476].map(id => [id, !!mods[id], mods[id]?.bytes ?? 0]),
           app: [636682,39687].map(id => [id, !!mods[id], mods[id]?.bytes ?? 0]),
           full: mods };
});
fs.writeFileSync('_registry2.json', JSON.stringify(res, null, 2));
console.log('chunks', res.chunkCount, 'modules', res.moduleCount);
console.log('missing deps:', JSON.stringify(res.missing));
console.log('app mods:', JSON.stringify(res.app));
await browser.close();
