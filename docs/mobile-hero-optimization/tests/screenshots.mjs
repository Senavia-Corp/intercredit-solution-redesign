// node docs/mobile-hero-optimization/tests/screenshots.mjs <carpeta> [tamaños]  (dist en http://localhost:4500)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [out, sizes = '1440x900,1920x1080,768x1024,320x568,390x844,400x750,430x932,375x667,844x390'] = process.argv.slice(2);
const fs = require('fs'); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];
for (const s of sizes.split(',')) {
  const [w, h] = s.split('x').map(Number);
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 1024, isMobile: w < 768 });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`${s}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') (!/ytimg|userway|TUNNEL/.test(m.text()+m.location().url)) && errors.push(`${s} console: ${m.text()} ${m.location().url}`); });
  await page.route('**/*userway*', r => r.abort());
  await page.route('**/booking.intercreditsolution.com/**', r => r.abort());
  await page.goto(`http://localhost:4500/?r=${Date.now()}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // Estado fijo: video pausado en el segundo 2 y con el fotograma pintado.
  await page.evaluate(() => new Promise(res => { const v = document.getElementById('hero-background-video'); if (!v) return res(); v.pause(); const done = () => requestAnimationFrame(() => requestAnimationFrame(res)); if (v.readyState >= 2 && Math.abs(v.currentTime - 2) < .05) return done(); v.addEventListener('seeked', done, { once: true }); v.currentTime = 2; setTimeout(res, 8000); }));
  await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
  await page.screenshot({ path: `${out}/${w}x${h}-viewport.jpg`, quality: 82 });
  const box = await page.evaluate(() => { const r = document.querySelector('main > section').getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top + scrollY - 0), width: innerWidth, height: r.bottom + scrollY }; });
  box.height = box.height - box.y; const top = await page.evaluate(() => document.querySelector('body > header').getBoundingClientRect().top + scrollY);
  await page.evaluate(() => document.querySelector('[data-site-bar]')?.style.setProperty('display','none'));
  await page.screenshot({ path: `${out}/${w}x${h}-hero-full.jpg`, quality: 82, fullPage: true, clip: { x: 0, y: 0, width: box.width, height: box.y + box.height } });
  await ctx.close();
}
await browser.close();
console.log(errors.length ? 'ERRORS\n' + [...new Set(errors)].join('\n') : 'no errors');
