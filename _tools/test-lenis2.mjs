import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const errs=[];
page.on('pageerror', e=>errs.push(String(e).slice(0,160)));
await page.goto('http://127.0.0.1:5175/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(5000);

// one big wheel kick, then sample every frame for 700ms
await page.mouse.move(720, 450);
const curve = await page.evaluate(async () => {
  const L = globalThis.__lenis;
  const out = [];
  L.scrollTo(3000, { duration: 1.0 });
  const t0 = performance.now();
  while (performance.now() - t0 < 700) {
    await new Promise(r => requestAnimationFrame(r));
    out.push({ t: Math.round(performance.now()-t0), target: Math.round(L.targetScroll), anim: Math.round(L.animatedScroll), win: Math.round(scrollY) });
  }
  return out;
});
// pick a few spread samples
const pick = [0,2,5,10,20,30,40].map(i=>curve[i]).filter(Boolean);
const monotonic = curve.every((s,i)=> i===0 || s.anim >= curve[i-1].anim - 1);
const settled = curve[curve.length-1];
console.log(JSON.stringify({ pick, curveLen: curve.length, monotonic, settled, errs }, null, 1));
await browser.close();
