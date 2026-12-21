// Analytics e2e over dist (docs/analytics-search-console/13-TESTING-RESULTS.md). Run: npm run e2e:analytics
// Pages are served from dist/ under the real host (https://www.intercreditsolution.com) by request interception, so the
// production-only loader runs as it would live. gtm.js is a stub that only counts loads: no request reaches Google, the
// booking engine or UserWay. What GTM does with each event (forwarding to GA4) is checked in GTM Preview, not here.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)('playwright');
const DIST = new URL('../dist/', import.meta.url).pathname;
const PROD = 'https://www.intercreditsolution.com';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm', '.xml': 'application/xml', '.txt': 'text/plain', '.vtt': 'text/vtt' };

const ALLOWED_KEYS = new Set(['event', 'page_type', 'language', 'site_env', 'cta_location', 'navigation_location', 'link_path',
  'menu_name', 'faq_id', 'video_type', 'analytics_consent', 'a11y_feature', 'gtm.start']);
const TOKEN = /^[a-z0-9_]{1,40}$/;

const serveDist = async (route) => {
  const url = new URL(route.request().url());
  let file = join(DIST, decodeURIComponent(url.pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) return route.fulfill({ status: 404, contentType: 'text/html', body: readFileSync(join(DIST, '404.html')) });
  return route.fulfill({ status: 200, contentType: TYPES[extname(file)] || 'application/octet-stream', body: readFileSync(file) });
};

const browser = await chromium.launch();
const newPage = async ({ host = PROD, viewport = { width: 1280, height: 900 } } = {}) => {
  const context = await browser.newContext({ viewport });
  const gtm = { loads: 0 };
  await context.route('https://www.googletagmanager.com/**', (route) => {
    gtm.loads += 1;
    return route.fulfill({ contentType: 'text/javascript', body: 'window.__gtmStub=(window.__gtmStub||0)+1;' });
  });
  await context.route(/^https:\/\/(cdn\.userway\.org|booking\.intercreditsolution\.com|i\.ytimg\.com|www\.youtube(-nocookie)?\.com|www\.google\.com)\//, (route) => route.abort());
  await context.route(`${host}/**`, serveDist);
  const page = await context.newPage();
  return { context, page, gtm };
};
const dl = (page) => page.evaluate(() => JSON.parse(JSON.stringify(window.dataLayer.map((e) => (e && e.length !== undefined && typeof e !== 'string' && !Array.isArray(e) && e[0] ? Array.from(e) : e)))));
const events = async (page, name) => (await dl(page)).filter((e) => e && e.event === name);
const settle = (page) => page.waitForFunction(() => window.icAnalytics && window.icAnalytics.trackEvent);

test('first visit: consent denied by default, banner shown, GTM not loaded', async () => {
  const { context, page, gtm } = await newPage();
  await page.goto(`${PROD}/services/credit-repair/`);
  await settle(page);
  const layer = await dl(page);
  const consent = layer.find((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'default')[2];
  assert.equal(consent.analytics_storage, 'denied');
  for (const k of ['ad_storage', 'ad_user_data', 'ad_personalization']) assert.equal(consent[k], 'denied');
  assert.deepEqual(layer.find((e) => e && e.page_type), { page_type: 'service', language: 'en', site_env: 'production' });
  assert.equal(await page.locator('[data-consent-banner]').isVisible(), true);
  assert.equal(gtm.loads, 0);
  assert.equal(await page.locator('iframe[src*="googletagmanager"], noscript').count(), 0);
  await context.close();
});

test('accept: GTM loads once, consent update granted, remembered on the next page', async () => {
  const { context, page, gtm } = await newPage();
  await page.goto(`${PROD}/`);
  await settle(page);
  await page.click('[data-consent-accept]');
  await page.waitForFunction(() => window.__gtmStub === 1);
  const update = (await dl(page)).find((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'update')[2];
  assert.equal(update.analytics_storage, 'granted');
  assert.equal(update.ad_storage, undefined);
  assert.equal(await page.locator('[data-consent-banner]').isVisible(), false);
  await page.goto(`${PROD}/about-us/`);
  await page.waitForFunction(() => window.__gtmStub === 1);
  assert.equal(await page.locator('[data-consent-banner]').isVisible(), false);
  assert.equal(gtm.loads, 2, 'one gtm.js per page view');
  assert.equal(await page.locator('script[src*="googletagmanager.com/gtm.js"]').count(), 1);
  const consent = (await dl(page)).find((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'default')[2];
  assert.equal(consent.analytics_storage, 'granted');
  assert.equal((await events(page, 'gtm.js')).length, 1);
  await context.close();
});

test('decline and withdrawal: nothing loads; revoking removes GA cookies', async () => {
  const { context, page, gtm } = await newPage();
  await page.goto(`${PROD}/`);
  await settle(page);
  await page.click('[data-consent-decline]');
  await page.reload();
  await settle(page);
  assert.equal(await page.locator('[data-consent-banner]').isVisible(), false);
  assert.equal(gtm.loads, 0);
  // Change of mind: allow, then withdraw from the footer.
  await page.click('footer [data-consent-open]');
  await page.click('[data-consent-accept]');
  await page.waitForFunction(() => window.__gtmStub === 1);
  await page.evaluate(() => { document.cookie = '_ga=GA1.1.123.456; path=/'; document.cookie = '_ga_1G52C47BTK=GS1.1.x; path=/'; });
  await page.click('footer [data-consent-open]');
  await page.click('[data-consent-decline]');
  const updates = (await dl(page)).filter((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === 'update').map((e) => e[2].analytics_storage);
  assert.deepEqual(updates, ['granted', 'denied'], 'the decline before the reload is in the previous page');
  assert.equal(await page.evaluate(() => /(^|; )_ga/.test(document.cookie)), false);
  assert.equal(await page.evaluate(() => localStorage.getItem('ic_consent_v1')), 'denied');
  await context.close();
});

test('previews never load GTM unless ?ic_analytics=preview', async () => {
  const host = 'https://intercredit-preview.vercel.app';
  const { context, page, gtm } = await newPage({ host });
  await page.goto(`${host}/`);
  await settle(page);
  assert.equal(await page.locator('[data-consent-banner]').isVisible(), false);
  await page.evaluate(() => localStorage.setItem('ic_consent_v1', 'granted'));
  await page.reload();
  await settle(page);
  assert.equal(gtm.loads, 0);
  await page.goto(`${host}/?ic_analytics=preview`);
  await page.waitForFunction(() => window.__gtmStub === 1);
  assert.equal((await dl(page)).find((e) => e && e.site_env).site_env, 'preview');
  await context.close();
});

test('manage page: no dataLayer, no GTM, no banner, even with consent', async () => {
  const { context, page, gtm } = await newPage();
  await page.goto(`${PROD}/`);
  await page.evaluate(() => localStorage.setItem('ic_consent_v1', 'granted'));
  await page.goto(`${PROD}/booking/manage/#t=secret-token-value`);
  await page.waitForLoadState('load');
  assert.equal(await page.evaluate(() => typeof window.dataLayer), 'undefined');
  assert.equal(await page.locator('[data-consent-banner], [data-consent-open]').count(), 0);
  assert.equal(gtm.loads, 0);
  await context.close();
});

test('site events: names, parameters and no personal data', async () => {
  // 1024 wide: the header shows its phone link (between sm and xl) and the desktop navigation.
  const { context, page } = await newPage({ viewport: { width: 1024, height: 800 } });
  await page.goto(`${PROD}/`);
  await settle(page);
  await page.click('[data-consent-decline]');
  // Clicks are measured on the way in; navigation is stopped so the dataLayer survives.
  await page.evaluate(() => document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); }));
  await page.locator('header a[href^="tel:"]:visible').first().click();
  await page.locator('footer a[href^="mailto:"]:visible').first().click();
  await page.locator('footer a[href="/about-us/"]').first().click();
  await page.locator('header a[href$="#book-consultation"]:visible').first().click();
  await page.locator('#faq details summary').first().click(); // open in the HTML: this closes it, no event
  await page.locator('#faq details summary').nth(1).click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.click('#solutions-toggle');
  const layer = await dl(page);
  const got = (name) => layer.filter((e) => e && e.event === name);
  assert.deepEqual(got('phone_click')[0], { event: 'phone_click', cta_location: 'header' });
  assert.deepEqual(got('email_click')[0], { event: 'email_click', cta_location: 'footer' });
  assert.deepEqual(got('navigation_click')[0], { event: 'navigation_click', navigation_location: 'footer', link_path: '/about-us/' });
  assert.deepEqual(got('booking_cta_click')[0], { event: 'booking_cta_click', cta_location: 'header' });
  assert.deepEqual(got('faq_expand'), [{ event: 'faq_expand', faq_id: 'faq_2' }]);
  assert.deepEqual(got('menu_open'), [{ event: 'menu_open', menu_name: 'services_menu' }]);
  // Mobile menu.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('#mobile-menu-toggle');
  assert.equal((await events(page, 'menu_open')).at(-1).menu_name, 'mobile_menu');
  // Every object the site pushed: allowed keys, token values (no @, no phone digits, no free text).
  for (const entry of await dl(page)) {
    if (Array.isArray(entry)) continue;
    for (const [key, value] of Object.entries(entry)) {
      assert.ok(ALLOWED_KEYS.has(key), `unexpected key ${key}`);
      if (key === 'gtm.start') continue;
      const ok = key === 'link_path' ? /^\/[a-z0-9\-/]*$/.test(value) : TOKEN.test(value);
      assert.ok(ok, `${key}=${value}`);
    }
  }
  // trackEvent refuses unknown events and arbitrary values.
  const refused = await page.evaluate(() => [
    window.icAnalytics.trackEvent('booking_complete', {}),
    window.icAnalytics.trackEvent('phone_click', { cta_location: 'Jane Doe jane@x.com', phone: '7865550100' }),
  ]);
  assert.equal(refused[0], null);
  assert.deepEqual(refused[1], { event: 'phone_click' });
  await context.close();
});

test('floating widgets: contact and accessibility events, settings kept on this device', async () => {
  const { context, page } = await newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${PROD}/about-us/`);
  await settle(page);
  await page.click('[data-consent-decline]');
  await page.evaluate(() => document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); }));
  // Contact panel: opens from its launcher, three options, each measured with cta_location contact_widget.
  await page.click('#contact-widget-toggle');
  assert.equal(await page.isVisible('#contact-panel'), true);
  assert.equal(await page.getAttribute('#contact-widget-toggle', 'aria-expanded'), 'true');
  const options = page.locator('#contact-panel .fw-option');
  assert.equal(await options.count(), 3);
  assert.equal(await options.nth(0).getAttribute('href'), '/contact-us/#book-consultation');
  assert.equal(await options.nth(1).getAttribute('href'), 'tel:+17862205838');
  assert.match(await options.nth(2).getAttribute('href'), /^https:\/\/wa\.me\/\d{11}\?text=/);
  assert.equal(await options.nth(2).getAttribute('target'), '_blank');
  for (const i of [0, 1, 2]) {
    if (!(await page.isVisible('#contact-panel'))) await page.click('#contact-widget-toggle');
    await options.nth(i).click();
    assert.equal(await page.isVisible('#contact-panel'), false, 'an option closes the panel');
  }
  // Escape closes and gives focus back to the launcher.
  await page.click('#contact-widget-toggle');
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('#contact-panel'), false);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'contact-widget-toggle');
  // Accessibility panel: opening it closes the contact panel; settings apply at once and persist.
  await page.click('#contact-widget-toggle');
  await page.click('#a11y-widget-toggle');
  assert.equal(await page.isVisible('#contact-panel'), false);
  assert.equal(await page.isVisible('#a11y-panel'), true);
  await page.click('[data-a11y-size="10"]');
  await page.check('[data-a11y="contrast"]');
  await page.check('[data-a11y="motion"]');
  await page.uncheck('[data-a11y="contrast"]');
  assert.equal(await page.evaluate(() => document.documentElement.style.fontSize), '110%');
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains('a11y-motion')), true);
  let layer = await dl(page);
  const got = (name) => layer.filter((e) => e && e.event === name);
  assert.deepEqual(got('menu_open').map((e) => e.menu_name), ['contact_widget', 'contact_widget', 'contact_widget', 'contact_widget', 'contact_widget', 'accessibility_widget']);
  assert.deepEqual(got('booking_cta_click'), [{ event: 'booking_cta_click', cta_location: 'contact_widget' }]);
  assert.deepEqual(got('phone_click'), [{ event: 'phone_click', cta_location: 'contact_widget' }]);
  assert.deepEqual(got('whatsapp_click'), [{ event: 'whatsapp_click', cta_location: 'contact_widget' }]);
  assert.deepEqual(got('accessibility_change').map((e) => e.a11y_feature), ['text_size_110', 'high_contrast_on', 'reduce_motion_on', 'high_contrast_off']);
  // Next page: applied in <head> before paint (no flash), and «Reduce motion» answers prefers-reduced-motion.
  await page.goto(`${PROD}/`);
  await settle(page);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.style.fontSize, document.documentElement.className.includes('a11y-motion'),
    matchMedia('(prefers-reduced-motion: reduce)').matches, document.querySelector('#hero-background-video')?.paused ?? true]), ['110%', true, true, true]);
  assert.equal(await page.isChecked('[data-a11y="motion"]', { force: true }), true);
  await page.click('#a11y-widget-toggle');
  await page.click('[data-a11y-reset]');
  assert.equal(await page.evaluate(() => localStorage.getItem('ic_a11y_v1')), null);
  assert.equal(await page.evaluate(() => document.documentElement.style.fontSize), '');
  layer = await dl(page);
  assert.deepEqual(got('accessibility_change').map((e) => e.a11y_feature), ['reset']);
  // Phones: no floating launchers; the bottom bar carries call, WhatsApp, booking and accessibility.
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.isVisible('#contact-widget-toggle'), false);
  assert.equal(await page.isVisible('#a11y-widget-toggle'), false);
  for (const sel of ['.site-bar-call[href^="tel:"]', '.site-bar-wa', '.site-bar-book', '#a11y-bar-toggle']) {
    const box = await page.locator(`[data-site-bar] ${sel}`).boundingBox();
    assert.ok(box && box.width >= 44 && box.height >= 44, `${sel} visible, ≥44 px`);
  }
  await page.click('[data-site-bar] .site-bar-wa');
  await page.click('#a11y-bar-toggle');
  assert.equal(await page.isVisible('#a11y-panel'), true);
  assert.equal(await page.isVisible('[data-fw-backdrop]'), true);
  await page.mouse.click(195, 40);
  assert.equal(await page.isVisible('#a11y-panel'), false, 'the backdrop closes the sheet');
  layer = await dl(page);
  assert.deepEqual(got('whatsapp_click'), [{ event: 'whatsapp_click', cta_location: 'mobile_bar' }]);
  assert.equal(got('menu_open').at(-1).menu_name, 'accessibility_widget');
  await context.close();
});

test('sitemap and robots: every URL is a built, indexable page with its own canonical on www', async () => {
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length >= 15);
  for (const loc of locs) {
    assert.ok(loc.startsWith(`${PROD}/`) && loc.endsWith('/') && !loc.includes('?'), loc);
    const file = join(DIST, new URL(loc).pathname, 'index.html');
    const html = readFileSync(file, 'utf8');
    assert.ok(!/name="robots"/.test(html) || !/noindex/.test(html), `${loc} is noindex`);
    assert.ok(html.includes(`<link href="${loc}" rel="canonical"/>`), `${loc} canonical`);
  }
  assert.ok(!locs.some((l) => /manage|admin|404/.test(l)));
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  assert.match(robots, /Sitemap: https:\/\/www\.intercreditsolution\.com\/sitemap\.xml/);
  assert.doesNotMatch(robots, /Disallow: \/\s*$/m);
});

test.after(() => browser.close());
