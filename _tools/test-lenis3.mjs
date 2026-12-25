import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',
         '--disable-frame-rate-limit','--disable-gpu-vsync'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
await page.goto('http://127.0.0.1:5175/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(6000);

// prove easing: after a jump, target is far ahead of animated for several frames
const probe = await page.evaluate(async () => {
  const L = globalThis.__lenis;
  const rows = [];
  L.scrollTo(4000, { duration: 1.2 });
  const t0 = performance.now();
  while (performance.now() - t0 < 900) {
    await new Promise(r => requestAnimationFrame(r));
    rows.push({
      t: +(performance.now()-t0).toFixed(0),
      target: Math.round(L.targetScroll),
      anim: Math.round(L.animatedScroll),
      gap: Math.round(L.targetScroll - L.animatedScroll),
    });
  }
  return rows;
});
const intermediate = probe.filter(r => r.gap > 5);
console.log('frames:', probe.length);
console.log('frames with easing gap:', intermediate.length);
console.log('first 8:', JSON.stringify(probe.slice(0,8)));
console.log('last:', JSON.stringify(probe[probe.length-1]));
console.log('max gap:', Math.max(...probe.map(r=>Math.abs(r.gap))));
await browser.close();
