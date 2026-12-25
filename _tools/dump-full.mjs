import { chromium } from 'playwright';
import fs from 'node:fs';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => {
  window.__chunks = [];
  const origPush = Array.prototype.push;
  let proxy;
  Object.defineProperty(globalThis, 'TURBOPACK', {
    configurable: true,
    get() {
      if (!proxy) {
        const t = [];
        proxy = new Proxy(t, {
          get(tt, p) {
            if (p === 'push') return (...args) => { try { window.__chunks.push(structuredCloneSafe(args)); } catch {} return origPush.apply(tt, args); };
            const v = tt[p];
            return typeof v === 'function' ? v.bind(tt) : v;
          },
          set(tt, p, v) { tt[p] = v; return true; },
        });
      }
      return proxy;
    },
    set(v) {},
  });
  function structuredCloneSafe(args) {
    return args.map(a => Array.isArray(a) ? a.map(x => typeof x === 'function' ? x : x) : a);
  }
});
const page = await ctx.newPage();
await page.goto('https://nousai.site/team/voidy', { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(8000);
// walk the page to ensure every lazily-registered module is present
await page.evaluate(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(3000);

const mods = await page.evaluate(() => {
  const chunks = window.__chunks || [];
  const out = {};
  for (const arg of chunks) {
    const arr = arg[0];
    if (!Array.isArray(arr)) continue;
    for (let i = 1; i < arr.length; i++) {
      if (typeof arr[i] === 'number' && typeof arr[i + 1] === 'function') {
        out[arr[i]] = Function.prototype.toString.call(arr[i + 1]);
        i++;
      }
    }
  }
  return out;
});

fs.writeFileSync('_all-modules.json', JSON.stringify(mods, null, 0));
console.log('modules captured:', Object.keys(mods).length);
console.log('636682 present:', !!mods['636682'], mods['636682']?.length);
console.log('39687 present:', !!mods['39687'], mods['39687']?.length);
await browser.close();
