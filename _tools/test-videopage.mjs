import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const errs=[];
page.on('pageerror', e=>errs.push(String(e).slice(0,200)));
await page.goto('http://127.0.0.1:5175/video.html', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(3500);
const info = await page.evaluate(()=>{
  const v=document.getElementById('v');
  return { readyState:v.readyState, duration:+v.duration.toFixed(2), w:v.videoWidth, h:v.videoHeight,
           paused:v.paused, currentTime:+v.currentTime.toFixed(2), muted:v.muted, error:v.error?String(v.error.code):null };
});
await page.screenshot({ path:'_videopage.png' });
// also verify rebuilt page still boots after restart
await page.goto('http://127.0.0.1:5175/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(5500);
const boot = await page.evaluate(()=>({boot:document.documentElement.dataset.boot, lenis:document.documentElement.dataset.lenis, sections:document.querySelectorAll('section[data-chapter]').length}));
console.log(JSON.stringify({ info, boot, errs }, null, 1));
await browser.close();
