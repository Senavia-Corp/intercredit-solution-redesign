// Homepage hero e2e over dist (Chromium). Run: npm run e2e:hero
// From 1024px the hero is the first screen: utility bar + header + hero (with its white trust rail) fill the viewport,
// the copy and the trust card share one bottom line, and the contact launcher waits while the hero is on screen.
// Pages are served from dist/ by request interception; YouTube, UserWay, GTM and the booking engine are blocked.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const DIST = new URL('../dist/', import.meta.url).pathname;
const HOST = 'http://hero.test';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm' };

const browser = await chromium.launch();
const open = async (width, height) => {
  const context = await browser.newContext({ viewport: { width, height } });
  await context.route(/^https:\/\/(cdn\.userway\.org|booking\.intercreditsolution\.com|i\.ytimg\.com|www\.youtube(-nocookie)?\.com|www\.googletagmanager\.com|cdn\.oncehub\.com)\//, (route) => route.abort());
  await context.route(`${HOST}/**`, (route) => {
    let file = join(DIST, decodeURIComponent(new URL(route.request().url()).pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, contentType: TYPES[extname(file)] || 'application/octet-stream', body: readFileSync(file) });
  });
  const page = await context.newPage();
  await page.goto(`${HOST}/`, { waitUntil: 'load' });
  await page.mouse.move(width / 2, height / 2);
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  return { context, page };
};
const box = (page, selector) => page.locator(selector).first().evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height };
});

const DESKTOP = [[1024, 700], [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 841], [1920, 1080], [2560, 1300]];

for (const [w, h] of DESKTOP) {
  test(`${w}×${h}: hero and trust rail fill the first screen, columns share a bottom line`, async () => {
    const { context, page } = await open(w, h);
    const rail = await box(page, '[data-hero-rail]');
    assert.ok(Math.abs(rail.bottom - h) <= 1, `rail ends at ${rail.bottom}, viewport ${h}`);
    assert.ok(rail.height <= 72, `rail is ${rail.height}px tall`);
    const actions = await box(page, '.hero-mf-actions');
    const card = await box(page, '.hero-trust');
    assert.ok(Math.abs(actions.bottom - card.bottom) <= 1, `buttons end at ${actions.bottom}, card at ${card.bottom}`);
    const titles = await page.locator('.hero-rail-item strong').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    titles.forEach((t) => assert.ok(t < 24, `a rail title wraps (${t}px)`));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), w, 'no horizontal overflow');
    await context.close();
  });
}

test('1440×900: contact launcher waits on the hero, comes back after scrolling; accessibility stays', async () => {
  const { context, page } = await open(1440, 900);
  const visibility = (s) => page.locator(s).first().evaluate((el) => getComputedStyle(el).visibility);
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.fw-contact')).visibility === 'hidden', null, { timeout: 3000 });
  assert.equal(await visibility('.fw-a11y'), 'visible');
  await page.evaluate(() => window.scrollTo(0, document.querySelector('.hero-mf').offsetHeight + 400));
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.fw-contact')).visibility === 'visible');
  await context.close();
});

test('Trust card: Google rating from the reviews data and Univision link to the authority section', async () => {
  const { context, page } = await open(1440, 900);
  const data = JSON.parse(readFileSync(new URL('../src/data/reviews.json', import.meta.url), 'utf8'));
  const google = page.locator('.hero-trust-google');
  assert.equal(await google.getAttribute('href'), '#google-reviews');
  assert.match(await google.getAttribute('aria-label'), new RegExp(`${data.averageRating.toFixed(1)} out of 5 on Google, ${data.totalReviews} reviews`));
  assert.equal(await page.locator('.hero-trust-tv').getAttribute('href'), '#authority-proof');
  assert.equal(await page.locator('.hero-trust-tv img').getAttribute('alt'), 'Univision');
  assert.equal(await page.locator('#authority-proof').count(), 1);
  await context.close();
});

test('390×844: same order on phones (copy, buttons, trust card, rail) without horizontal overflow', async () => {
  const { context, page } = await open(390, 844);
  const actions = await box(page, '.hero-mf-actions');
  const card = await box(page, '.hero-trust');
  const rail = await box(page, '[data-hero-rail]');
  assert.ok(actions.bottom <= card.top && card.bottom <= rail.top, 'buttons → card → rail');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
  await context.close();
});

test.after(() => browser.close());
