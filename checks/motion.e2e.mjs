// Motion system end-to-end checks, run against the built dist/ (never against a dev server).
//   node checks/motion.e2e.mjs              → Chromium, Firefox and WebKit when installed
//   BROWSERS=chromium node checks/motion.e2e.mjs
// The data-reveal API is exercised on docs/motion-design-system/demo.html, served only here at
// /__motion-demo/ (it is not in dist and never deployed). An engine that will not launch is NOT TESTED.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const loadPlaywright = () => {
  for (const from of [import.meta.url, `${process.cwd()}/`, '/opt/node-tools/']) {
    try { return createRequire(from)('playwright'); } catch {}
  }
  try { return require('@playwright/test'); } catch {}
  console.error('Playwright not found: npm i -D playwright (or run where it is installed).');
  process.exit(2);
};
const playwright = loadPlaywright();

const DIST = resolve('dist');
const DEMO = resolve('docs/motion-design-system/demo.html');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt', '.json': 'application/json' };
const fileFor = (pathname) => {
  const clean = decodeURIComponent(pathname.split('?')[0]);
  if (clean === '/__motion-demo/') return DEMO;
  let file = join(DIST, clean);
  if (!file.startsWith(DIST)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  return existsSync(file) ? file : null;
};
const server = createServer((req, res) => {
  const file = fileFor(new URL(req.url, 'http://x').pathname);
  if (!file) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const BASE = `http://127.0.0.1:${server.address().port}`;
const DEMO_URL = BASE + '/__motion-demo/';
const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };

async function newPage(browser, viewport, options = {}) {
  const context = await browser.newContext({ viewport, ...options });
  const page = await context.newPage();
  // Third parties are not under test (and are not reachable from every machine).
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  page.errors = [];
  page.on('pageerror', (error) => page.errors.push(String(error)));
  return { context, page };
}
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const frames = (page) => page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
const scrollTo = async (page, y) => { await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y); await frames(page); };
const pending = (page, selector) => page.$eval(selector, (el) => el.classList.contains('motion-pending'));
const settled = (page, selector) => page.waitForFunction((s) => {
  const el = document.querySelector(s), st = getComputedStyle(el);
  return !el.classList.contains('motion-pending') && !el.classList.contains('motion-revealing') && st.opacity === '1' && ['none', '0px'].includes(st.translate) && st.scale === 'none';
}, selector, { timeout: 4000 });
const delay = (page, selector) => page.$eval(selector, (el) => el.style.getPropertyValue('--motion-delay'));
const hiddenText = (page) => page.evaluate(() => [...document.querySelectorAll('main *')].filter((el) => getComputedStyle(el).opacity === '0' && el.textContent.trim()).length);

const tests = {
  '01 Without JavaScript nothing is hidden': async (browser) => {
    for (const url of [DEMO_URL, BASE + '/']) {
      const { context, page } = await newPage(browser, DESKTOP, { javaScriptEnabled: false });
      await page.goto(url, { waitUntil: 'load' });
      assert(await hiddenText(page) === 0, 'hidden text without JS on ' + url);
      await context.close();
    }
  },
  '02 Above the fold: h1 untouched, no transparent start, nothing pending': async (browser) => {
    const { context, page } = await newPage(browser, DESKTOP);
    await page.goto(DEMO_URL, { waitUntil: 'load' });
    assert(!(await page.getAttribute('#above-h1', 'data-motion')) || !(await pending(page, '#above-h1')), 'h1 pending');
    const h1 = await page.$eval('#above-h1', (el) => ({ animated: el.getAnimations().length, opacity: getComputedStyle(el).opacity }));
    assert(h1.animated === 0 && h1.opacity === '1', 'h1 animated: ' + JSON.stringify(h1));
    const eyebrow = await page.$eval('#above-eyebrow', (el) => el.getAnimations().map((a) => a.effect.getKeyframes()[0].opacity));
    assert(eyebrow.length === 1 && eyebrow[0] >= 0.35, 'eyebrow load entrance starts at ' + eyebrow);
    assert(await page.$$eval('.motion-pending', (els) => els.filter((el) => el.getBoundingClientRect().top < innerHeight).length) === 0, 'pending on screen');
    assert(page.errors.length === 0, page.errors.join(' | '));
    await context.close();
  },
  '03 Registration: variants, opt-out, unknown variant, media fallback': async (browser) => {
    const { context, page } = await newPage(browser, DESKTOP);
    await page.goto(DEMO_URL, { waitUntil: 'load' });
    for (const [id, variant] of [['intro-eyebrow', 'subtle'], ['intro-title', 'editorial'], ['intro-copy', 'rise'], ['intro-line', 'line'], ['media-framed', 'media'], ['fade-copy', 'fade'], ['tall', 'fade']]) {
      assert(await page.getAttribute('#' + id, 'data-motion') === variant, `${id} → ${variant}`);
      assert(await pending(page, '#' + id), id + ' pending below the fold');
    }
    assert(await page.getAttribute('#card-6', 'data-motion') === null, 'data-motion-off is ignored');
    assert(await page.getAttribute('#unknown-variant', 'data-motion') === null, 'unknown variant stays static');
    assert(await page.getAttribute('#media-loose', 'data-reveal') === 'fade' && await page.getAttribute('#media-loose', 'data-reveal-fallback') === 'media', 'unclipped media falls back to fade');
    assert(await page.$eval('#intro-line', (el) => getComputedStyle(el).opacity) === '1', 'lines never go transparent');
    await context.close();
  },
  '04 Stagger: sequence and visible rows, capped; one column never waits': async (browser) => {
    const expected = { desktop: { seq: ['0ms', '80ms', '160ms', '240ms'], grid: ['0ms', '80ms', '160ms', '0ms', '80ms'] }, phone: { seq: ['0ms', '50ms', '100ms', '150ms'], grid: ['0ms', '0ms', '0ms', '0ms', '0ms'] } };
    for (const [name, viewport] of [['desktop', DESKTOP], ['phone', PHONE]]) {
      const { context, page } = await newPage(browser, viewport);
      await page.goto(DEMO_URL, { waitUntil: 'load' });
      const seq = [];
      for (const id of ['intro-eyebrow', 'intro-title', 'intro-copy', 'intro-line']) seq.push(await delay(page, '#' + id));
      const grid = [];
      for (let i = 1; i <= 5; i++) grid.push(await delay(page, '#card-' + i));
      assert(JSON.stringify(seq) === JSON.stringify(expected[name].seq), `${name} sequence ${seq}`);
      assert(JSON.stringify(grid) === JSON.stringify(expected[name].grid), `${name} grid ${grid}`);
      await context.close();
    }
  },
  '05 Reveal on scroll finishes clean': async (browser) => {
    for (const viewport of [DESKTOP, PHONE]) {
      const { context, page } = await newPage(browser, viewport);
      await page.goto(DEMO_URL, { waitUntil: 'load' });
      await page.$eval('#cards', (el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      for (let i = 1; i <= 5; i++) await settled(page, '#card-' + i);
      await page.$eval('#media', (el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
      await settled(page, '#media-framed');
      await settled(page, '#media-loose');
      assert(page.errors.length === 0, page.errors.join(' | '));
      await context.close();
    }
  },
  '06 Tall blocks reveal when their top passes 75% of the screen': async (browser) => {
    const { context, page } = await newPage(browser, DESKTOP);
    await page.goto(DEMO_URL, { waitUntil: 'load' });
    const top = await page.$eval('#tall', (el) => el.getBoundingClientRect().top + scrollY);
    await scrollTo(page, top - DESKTOP.height * 0.85);
    await frames(page);
    assert(await pending(page, '#tall'), 'still pending at 85%');
    await scrollTo(page, top - DESKTOP.height * 0.6);
    await page.waitForFunction(() => !document.querySelector('#tall').classList.contains('motion-pending'), null, { timeout: 2000 });
    await context.close();
  },
  '07 Fast fling, anchors and observer cleanup': async (browser) => {
    const { context, page } = await newPage(browser, PHONE);
    await page.addInitScript(() => {
      window.__disconnects = 0;
      const original = IntersectionObserver.prototype.disconnect;
      IntersectionObserver.prototype.disconnect = function () { window.__disconnects++; return original.call(this); };
    });
    await page.goto(DEMO_URL + '#media', { waitUntil: 'load' });
    assert(!(await pending(page, '#intro-title')), 'content above an anchor is not hidden');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForFunction(() => document.querySelectorAll('.motion-pending').length === 0, null, { timeout: 2000 });
    await page.waitForFunction(() => window.__disconnects >= 2, null, { timeout: 2000 });
    await context.close();
  },
  '08 Keyboard focus shows pending content at once': async (browser) => {
    const { context, page } = await newPage(browser, DESKTOP);
    await page.goto(DEMO_URL, { waitUntil: 'load' });
    assert(await pending(page, '#card-1'), 'card pending before focus');
    await page.focus('#card-link');
    assert(!(await pending(page, '#card-1')), 'focused card shown');
    await context.close();
  },
  '09 Reduced motion, also when it changes mid-session': async (browser) => {
    let { context, page } = await newPage(browser, DESKTOP, { reducedMotion: 'reduce' });
    await page.goto(DEMO_URL, { waitUntil: 'load' });
    assert(await page.$$eval('.motion-pending', (els) => els.length) === 0, 'nothing pending');
    assert(await page.evaluate(() => document.getAnimations().length) === 0, 'no animations');
    await context.close();
    ({ context, page } = await newPage(browser, DESKTOP));
    await page.goto(DEMO_URL, { waitUntil: 'load' });
    assert(await page.$$eval('.motion-pending', (els) => els.length) > 0, 'pending before the change');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => document.querySelectorAll('.motion-pending').length === 0, null, { timeout: 2000 });
    await context.close();
  },
  '10 Kill switch: ?motion=off': async (browser) => {
    for (const url of [DEMO_URL + '?motion=off', BASE + '/?motion=off']) {
      const { context, page } = await newPage(browser, DESKTOP);
      await page.goto(url, { waitUntil: 'load' });
      assert(await page.evaluate(() => document.documentElement.hasAttribute('data-motion-off')), 'flag set');
      assert(await page.$$eval('.motion-pending', (els) => els.length) === 0, 'nothing pending on ' + url);
      assert(await page.evaluate(() => document.getAnimations().filter((a) => !a.animationName && !a.transitionProperty).length) === 0, 'no script animations on ' + url);
      await context.close();
    }
  },
  '11 Late start never hides what is already above the screen': async (browser) => {
    const { context, page } = await newPage(browser, DESKTOP);
    let release;
    const gate = new Promise((ok) => { release = ok; });
    await page.route('**/assets/motion.js', async (route) => { await gate; await route.continue(); });
    // A deferred script holds DOMContentLoaded back, so only wait for the markup.
    await page.goto(DEMO_URL, { waitUntil: 'commit' });
    await page.waitForSelector('#last', { state: 'attached' });
    await page.$eval('#media', (el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    release();
    await page.waitForFunction(() => document.querySelector('#last')?.dataset.motion, null, { timeout: 4000 });
    for (const id of ['#intro-title', '#card-1', '#media-framed']) assert(!(await pending(page, id)), id + ' hidden after a late start');
    assert(await pending(page, '#last'), 'content below still waits');
    await context.close();
  },
  '12 Every page: no errors, nothing left hidden, no extra overflow': async (browser) => {
    const routes = ['/', ...readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('index.html') && f !== 'index.html').map((f) => '/' + f.replace(/index\.html$/, ''))];
    for (const viewport of [DESKTOP, PHONE]) {
      const { context, page } = await newPage(browser, viewport);
      for (const route of routes) {
        await page.goto(BASE + route, { waitUntil: 'load' });
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForFunction(() => document.querySelectorAll('.motion-pending').length === 0, null, { timeout: 3000 })
          .catch(() => { throw new Error(route + ': content left hidden after a fling'); });
        const width = await page.evaluate(() => document.documentElement.scrollWidth);
        await page.goto(BASE + route + '?motion=off', { waitUntil: 'load' });
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const still = await page.evaluate(() => document.documentElement.scrollWidth);
        assert(width === still, `${route} at ${viewport.width}: motion changes the page width (${width} vs ${still})`);
      }
      assert(page.errors.length === 0, page.errors.join(' | '));
      await context.close();
    }
  },
  '13 Service template and How it works: migrated, and the switch also stops artwork and scenes': async (browser) => {
    const { context, page } = await newPage(browser, DESKTOP);
    for (const route of ['/services/credit-repair/', '/how-it-works/']) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      // Every reveal is declared: no legacy selector target, nothing inside the hero artwork or a scene.
      const stray = await page.$$eval('.motion-pending, .motion-revealing', (els) => els.filter((el) => !el.matches('[data-reveal]:not([data-reveal=""])') || el.closest('.ic-art, [data-st-motion]')).length);
      assert(stray === 0, route + ': ' + stray + ' undeclared or nested reveal targets');
      await page.goto(BASE + route + '?motion=off', { waitUntil: 'load' });
      await frames(page);
      const running = await page.evaluate(() => document.getAnimations().filter((a) => a.effect?.target?.closest?.('.ic-art, [data-st-motion]')).length);
      assert(running === 0, route + '?motion=off: ' + running + ' artwork or scene animations still running');
      assert(await page.$$eval('[data-st-wait], .ic-art[data-ambient]', (els) => els.length) === 0, route + '?motion=off: scene waiting or ambient loop on');
    }
    assert(page.errors.length === 0, page.errors.join(' | '));
    await context.close();
  },
};

const wanted = (process.env.BROWSERS || 'chromium,firefox,webkit').split(',');
const results = [];
for (const engine of wanted) {
  let browser;
  try { browser = await playwright[engine].launch(); } catch (error) { results.push({ engine, name: '(all)', status: 'NOT TESTED', note: String(error).split('\n')[0] }); continue; }
  for (const [name, test] of Object.entries(tests)) {
    try { await test(browser); results.push({ engine, name, status: 'PASS' }); }
    catch (error) { results.push({ engine, name, status: 'FAIL', note: String(error).split('\n')[0] }); }
  }
  await browser.close();
}
server.close();
for (const r of results) console.log(`${r.status.padEnd(10)} ${r.engine.padEnd(8)} ${r.name}${r.note ? ' — ' + r.note : ''}`);
const failed = results.filter((r) => r.status === 'FAIL').length;
const passed = results.filter((r) => r.status === 'PASS').length;
console.log(`\n${passed} passed, ${failed} failed, ${results.filter((r) => r.status === 'NOT TESTED').length} not tested`);
process.exit(failed ? 1 : passed ? 0 : 2);
