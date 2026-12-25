import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const failed = [];
page.on('response', r => { if (r.status() >= 400) failed.push([r.status(), r.url()]); });
await page.goto('http://127.0.0.1:5175/', { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(4000);
const info = await page.evaluate(async () => {
  await document.fonts.ready;
  const loaded = [...document.fonts].map(f => ({
    family: f.family, weight: f.weight, style: f.style, status: f.status,
    unicodeRange: (f.unicodeRange||'').slice(0,30),
  }));
  const h1 = document.querySelector('h1, h2, [class*="line"]');
  const cs = h1 ? getComputedStyle(h1) : null;
  const root = getComputedStyle(document.documentElement);
  return {
    fontCount: loaded.length,
    loaded: loaded.filter(f => f.status === 'loaded').length,
    families: [...new Set(loaded.map(f => f.family))],
    notLoaded: loaded.filter(f => f.status !== 'loaded'),
    headingFont: cs ? cs.fontFamily : null,
    headingWeight: cs ? cs.fontWeight : null,
    headingSize: cs ? cs.fontSize : null,
    vars: {
      sans: root.getPropertyValue('--font-geist-sans').trim(),
      serif: root.getPropertyValue('--font-geist-serif').trim(),
      mono: root.getPropertyValue('--font-geist-mono').trim(),
      outfit: root.getPropertyValue('--font-outfit').trim(),
      default: root.getPropertyValue('--default-font-family').trim(),
    },
    bodyFont: getComputedStyle(document.body).fontFamily,
  };
});
console.log(JSON.stringify(info, null, 1));
console.log('--- failed requests ---');
console.log(failed.length ? failed : 'none');
await browser.close();
