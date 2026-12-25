import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
await page.goto('http://127.0.0.1:5175/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(5000);

// Drive Lenis with a synthetic 60fps clock so headless timing cannot
// complete the easing in one step. This isolates the easing itself.
const rows = await page.evaluate(() => {
  const L = globalThis.__lenis;
  const out = [];
  let t = performance.now();
  L.scrollTo(4000, { duration: 1.0, force: true });
  for (let i = 0; i < 70; i++) {
    t += 16.67;
    L.raf(t);
    out.push({ i, target: Math.round(L.targetScroll), anim: Math.round(L.animatedScroll),
               gap: Math.round(L.targetScroll - L.animatedScroll) });
  }
  return out;
});
const easing = rows.filter(r => r.gap > 5);
console.log('frames:', rows.length, '| frames still easing:', easing.length);
console.log('curve sample:', JSON.stringify(rows.filter((_,i)=>i%10===0)));
console.log('max gap:', Math.max(...rows.map(r=>Math.abs(r.gap))));
console.log('settled at end:', JSON.stringify(rows[rows.length-1]));
await browser.close();
