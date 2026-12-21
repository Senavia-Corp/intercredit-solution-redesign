// /how-it-works/ end-to-end checks on the built dist (never on a dev server). Run: npm run e2e:hiw
// Serves dist/ from a local static server, opens the page in Chromium and checks structure, behaviour and copy rules
// from docs/how-it-works/20-QUALITY-ACCEPTANCE-CRITERIA.md. Waits for states, not for milliseconds.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

// Playwright is not a dependency of the site (same loader as checks/header-nav.e2e.mjs).
const loadPlaywright = () => {
  for (const from of [import.meta.url, `${process.cwd()}/`, '/opt/node-tools/', `${process.env.NODE_PATH || ''}/`]) {
    try { return createRequire(from)('playwright'); } catch {}
  }
  console.error('Playwright not found: npm i -D playwright (or run where it is installed).');
  process.exit(2);
};
const { chromium } = loadPlaywright();

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json', '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt' };
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(dist, path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
let browser; let base;
before(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server.close(); });

// Third-party hosts that must not be contacted by the page itself. The booking engine is blocked so the phone
// fallback stays (the widget is checked by booking-check). Google Fonts stay allowed: without the icon font, icon
// names render as text and fake overflow.
const openPage = async (options = {}, path = '/how-it-works/') => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
  const requests = [];
  await context.route(/booking\.intercreditsolution\.com|userway|googletagmanager|i\.ytimg\.com/, (route) => route.abort());
  const page = await context.newPage();
  page.on('request', (r) => requests.push(r.url()));
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base + path, { waitUntil: 'load' });
  return { context, page, requests, errors };
};

test('structure: one H1, sections in order, one booking widget, JSON-LD valid', async () => {
  const { context, page, errors } = await openPage();
  assert.equal(await page.locator('h1').count(), 1);
  const ids = await page.locator('main section[id]').evaluateAll((s) => s.map((x) => x.id));
  assert.deepEqual(ids, ['top', 'starting-point', 'process', 'advisor', 'first-consultation', 'evidence', 'faq', 'booking', 'next-step']);
  assert.equal(await page.locator('[data-booking-widget], #SOIDIV_InterCreditSolution').count(), 1);
  assert.equal(await page.locator('#book-consultation').count(), 1);
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  const types = ld['@graph'].map((n) => n['@type']);
  assert.deepEqual(types, ['WebPage', 'BreadcrumbList', 'FAQPage']);
  assert.equal(ld['@graph'][2].mainEntity.length, await page.locator('#faq details').count());
  assert.deepEqual(errors, []);
  await context.close();
});

test('navigation: How It Works links to the page and is current here; every CTA books in place', async () => {
  const { context, page } = await openPage();
  const current = page.locator('header a[aria-current="page"]');
  assert.ok(await current.count() >= 1, 'a nav link is marked current');
  assert.equal(await current.first().getAttribute('href'), '/how-it-works/');
  assert.equal(await page.locator('a[href="/contact-us/#book-consultation"]').count(), 0);
  const home = await (await fetch(`${base}/`)).text();
  assert.ok(home.includes('href="/how-it-works/"'), 'home header links to /how-it-works/');
  assert.ok(!home.includes('href="/#personalized-strategy">How It Works'), 'old anchor no longer in the menu');
  await context.close();
});

test('process: tabs follow the ARIA pattern and arrow keys move between steps', async () => {
  const { context, page } = await openPage();
  const tabs = page.locator('[data-pp] [role="tab"]');
  assert.equal(await tabs.count(), 3);
  await tabs.nth(0).click();
  await page.locator('[data-pp][data-active="review"]').waitFor();
  await page.keyboard.press('ArrowRight');
  await page.locator('[data-pp][data-active="strategy"]').waitFor();
  assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.ppTab), 'strategy');
  await context.close();
});

test('evidence: review filter by language, arrows disable at the ends, no YouTube request before a click', async () => {
  const { context, page, requests } = await openPage();
  const all = await page.locator('#evidence .hiw-rev').count();
  assert.ok(all >= 10, 'reviews rendered from reviews.json');
  await page.click('#evidence [data-filter="es"]');
  const es = await page.locator('#evidence .hiw-rev:visible').count();
  assert.ok(es > 0 && es < all);
  assert.equal(await page.locator('#evidence .hiw-rev[data-lang="en"]:visible').count(), 0);
  assert.equal(await page.locator('#evidence [data-carousel-prev]').first().isDisabled(), true);
  assert.ok(!requests.some((u) => /youtube(-nocookie)?\.com/.test(u)), 'no YouTube before a click');
  await context.close();
});

test('mobile 375×548: no horizontal overflow, CTA in the first screen', async () => {
  const { context, page } = await openPage({ viewport: { width: 375, height: 548 }, isMobile: true, hasTouch: true });
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 0, `horizontal overflow ${overflow}px`);
  const cta = await page.locator('#top a[href="#book-consultation"]').first().boundingBox();
  assert.ok(cta && cta.y + cta.height <= 548 + 400, 'primary CTA close to the first screen');
  await context.close();
});

test('reduced motion and no JavaScript: content stays readable', async () => {
  const rm = await openPage({ reducedMotion: 'reduce' });
  assert.ok(await rm.page.locator('.ic-art').first().isVisible());
  await rm.context.close();
  const nojs = await openPage({ javaScriptEnabled: false });
  for (const id of ['review', 'strategy', 'guidance']) assert.ok(await nojs.page.locator(`#step-${id} h3`).isVisible());
  assert.ok(await nojs.page.locator('#book-consultation a[href^="tel:"]').isVisible(), 'phone fallback without JS');
  await nojs.context.close();
});

test('copy rules: no free / no-obligation / guarantee claims, rights sentence before the widget', async () => {
  const html = await (await fetch(`${base}/how-it-works/`)).text();
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  for (const bad of [/free consultation/i, /consultation[^.]{0,40}\b(free|no cost)\b/i, /no obligation/i, /\bwe guarantee\b/i, /guaranteed results/i, /fix your credit/i, /\b\d+\s+years\b/i]) {
    assert.ok(!bad.test(text), `forbidden phrase ${bad}`);
  }
  assert.ok(html.indexOf('hiw-rights') < html.indexOf('id="book-consultation"'), 'rights sentence before the widget');
  assert.ok(/Results vary and are not guaranteed/.test(text));
  assert.ok(!/\[APPROVAL|hiw-pending|PROTOTYPE/.test(html), 'no planning markers');
});
