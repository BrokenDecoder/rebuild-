import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const errs=[];
page.on('pageerror', e=>errs.push(String(e).slice(0,200)));
page.on('console', m=>{ if(m.type()==='error') errs.push('console:'+m.text().slice(0,200)); });
await page.goto('http://127.0.0.1:5175/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(5000);

const before = await page.evaluate(()=>({
  boot: document.documentElement.dataset.boot,
  lenis: document.documentElement.dataset.lenis,
  lenisObj: !!globalThis.__lenis,
  htmlClass: document.documentElement.className.includes('lenis'),
  scrollY, height: document.body.scrollHeight,
}));

// drive it with real wheel events and sample the smoothed position
await page.mouse.move(720, 450);
const samples=[];
for (let i=0;i<24;i++){
  await page.mouse.wheel(0, 320);
  await page.waitForTimeout(70);
  samples.push(await page.evaluate(()=>({raw: Math.round(scrollY), target: Math.round(globalThis.__lenis?.targetScroll ?? -1), anim: Math.round(globalThis.__lenis?.animatedScroll ?? -1)})));
}
await page.waitForTimeout(1200);
const after = await page.evaluate(()=>({scrollY, lenisScroll: Math.round(globalThis.__lenis?.scroll ?? -1)}));

// are the two values converging (lenis leading, raw following) ?
const lagging = samples.filter(s=>s.anim>=0 && Math.abs(s.raw-s.anim)>1).length;
console.log(JSON.stringify({before, after, samples:samples.slice(0,10), framesWithLag:lagging, errs:errs.slice(0,5)}, null, 1));
await browser.close();
