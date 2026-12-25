import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const URLS = { live: 'https://nousai.site/team/voidy', offline: 'http://127.0.0.1:5174/team/voidy' };
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const out = {};
for (const [k, url] of Object.entries(URLS)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0,200)));
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(9000); // let shaders compile + first frames
  const probe = await page.evaluate(async () => {
    const cv = document.querySelector('canvas');
    if (!cv) return { noCanvas: true };
    const c = document.createElement('canvas'); c.width=16; c.height=16;
    const g = c.getContext('2d');
    g.drawImage(cv, 0, 0, 16, 16);
    const d = g.getImageData(0,0,16,16).data;
    const colours = new Set();
    let sum = 0;
    for (let i=0;i<d.length;i+=4){ colours.add(`${d[i]},${d[i+1]},${d[i+2]}`); sum += d[i]+d[i+1]+d[i+2]; }
    return { unique: colours.size, avg: +(sum/(d.length/4)/3).toFixed(2),
             samples: [...colours].slice(0,6), w: cv.width, h: cv.height,
             gl: (()=>{ try { const t=document.createElement('canvas').getContext('webgl2');
               return t ? t.getParameter(t.VERSION) : 'no-webgl2'; } catch(e){ return 'err:'+e.message; } })() };
  });
  out[k] = { probe, errs };
  await ctx.close();
}
console.log(JSON.stringify(out, null, 2));
await browser.close();
