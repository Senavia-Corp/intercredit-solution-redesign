// Header & navigation end-to-end checks, run against the built dist/ (never against a dev server).
//   node checks/header-nav.e2e.mjs            → Chromium, Firefox and WebKit when installed
//   BROWSERS=chromium node checks/header-nav.e2e.mjs
// Needs Playwright with its browsers (not a dependency of the site: `npx playwright install` once, or a machine
// that has them). An engine that will not launch is reported NOT TESTED, never as a pass.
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
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.webm': 'video/webm', '.vtt': 'text/vtt', '.json': 'application/json' };
const fileFor = (pathname) => {
  const clean = decodeURIComponent(pathname.split('?')[0]);
  let file = join(DIST, clean);
  if (!file.startsWith(DIST)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  return existsSync(file) ? file : null;
};
const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  // vercel.json trailingSlash: a directory without its slash redirects, like production.
  if (!extname(pathname) && !pathname.endsWith('/') && fileFor(pathname + '/')) { res.writeHead(308, { location: pathname + '/' }); return res.end(); }
  const file = fileFor(pathname);
  if (!file) { res.writeHead(404, { 'content-type': TYPES['.html'] }); return res.end(readFileSync(join(DIST, '404.html'))); }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const BASE = `http://127.0.0.1:${server.address().port}`;

const pages = ['/', ...readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('index.html') && f !== 'index.html').map((f) => '/' + f.replace(/index\.html$/, ''))];
const results = [];
const record = (engine, name, status, note = '') => { results.push({ engine, name, status, note }); };

async function newPage(browser, viewport, options = {}) {
  const context = await browser.newContext({ viewport, ...options });
  const page = await context.newPage();
  // Third parties are not under test (and are not reachable from every machine).
  // Google Fonts stay on: without the icon font, icon names render as wide text and fake an overflow.
  await page.route(/userway|booking\.intercreditsolution|ytimg|youtube|google\.com\/maps/, (route) => route.abort());
  const goto = page.goto.bind(page);
  page.goto = async (url, options) => { const response = await goto(url, options); await page.evaluate(() => document.fonts.ready); return response; };
  page.errors = [];
  page.on('pageerror', (error) => page.errors.push(String(error)));
  return { context, page };
}
const scrollAndSettle = async (page, y) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await page.waitForFunction((top) => Math.abs(window.scrollY - top) < 2 || window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2, y);
  // Two frames: the header updates on the next animation frame.
  await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))));
};
const state = (page) => page.getAttribute('[data-site-header]', 'data-state');
const box = (page, selector) => page.$eval(selector, (el) => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height, width: r.width }; });
const assert = (condition, message) => { if (!condition) throw new Error(message); };

const tests = {
  '01 Header renders (desktop and phone)': async (browser) => {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
      const { context, page } = await newPage(browser, viewport);
      await page.goto(BASE + '/about-us/');
      // From 1280 the logo is the centred round badge; below, the inline logo on the left.
      const logo = viewport.width >= 1280 ? '[data-site-header] .logo-badge' : '[data-site-header] .site-brand';
      assert(await page.isVisible(logo), 'logo visible');
      assert(await page.getAttribute(logo, 'href') === '/', 'logo links home');
      if (viewport.width >= 1280) {
        const badge = await box(page, logo);
        assert(Math.abs((badge.left + badge.right) / 2 - viewport.width / 2) <= 1, 'badge centred');
        assert(badge.bottom - (await box(page, '[data-site-header]')).bottom <= 56, `badge hangs ${badge.bottom}`);
      }
      assert(await page.isVisible('.utility-bar'), 'utility bar visible');
      const h = await box(page, '[data-site-header]');
      assert(viewport.width >= 1280 ? h.height <= 77 : h.height <= 61, `header height ${h.height}`);
      assert(page.errors.length === 0, 'console errors: ' + page.errors.join(' | '));
      await context.close();
    }
  },
  '02 Desktop navigation links': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1280, height: 800 });
    await page.goto(BASE + '/');
    const links = await page.$$eval('.site-nav a.site-nav-link', (as) => as.map((a) => [a.textContent.trim(), a.getAttribute('href')]));
    assert(JSON.stringify(links.map(([t]) => t)) === JSON.stringify(['How It Works', 'About', 'Contact']), 'links: ' + links);
    for (const [, href] of links) assert(await page.isVisible(`.site-nav a[href="${href}"]`), href + ' visible');
    await page.click('.site-nav a[href="/about-us/"]');
    await page.waitForURL('**/about-us/');
    assert(await page.getAttribute('.site-nav a[href="/about-us/"]', 'aria-current') === 'page', 'aria-current on About');
    await context.close();
  },
  '03 Services mega menu': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1366, height: 800 });
    await page.goto(BASE + '/reviews/');
    await page.hover('#solutions-toggle');
    await page.waitForTimeout(250);
    assert(!(await page.$('#solutions-dropdown[data-open]')), 'hover alone does not open it');
    await page.click('#solutions-toggle');
    await page.waitForSelector('#solutions-dropdown[data-open]');
    assert(await page.getAttribute('#solutions-toggle', 'aria-expanded') === 'true', 'aria-expanded true');
    const header = await box(page, '[data-site-header]');
    const mega = await box(page, '#solutions-dropdown');
    assert(mega.top >= header.bottom - 1, `menu starts under the header (${mega.top} vs ${header.bottom})`);
    await page.hover('#mega-tab-1');
    await page.waitForSelector('#mega-panel-1:not([hidden])');
    const href = await page.getAttribute('#mega-panel-1 a.mega-service', 'href');
    await page.click('#mega-panel-1 a.mega-service');
    await page.waitForURL('**' + href);
    await context.close();
  },
  '04 Mobile menu opens and closes': async (browser) => {
    const { context, page } = await newPage(browser, { width: 390, height: 844 });
    await page.goto(BASE + '/services/');
    await page.click('#mobile-menu-toggle');
    await page.waitForSelector('#mobile-navigation:not(.hidden)');
    assert(await page.getAttribute('#mobile-menu-toggle', 'aria-expanded') === 'true', 'aria-expanded');
    assert(await page.evaluate(() => document.activeElement.id) === 'mobile-menu-close', 'focus on close');
    assert(await page.evaluate(() => document.body.classList.contains('overflow-hidden')), 'page scroll locked');
    await page.click('#mobile-navigation summary >> nth=0');
    assert(await page.isVisible('#mobile-navigation details[open] a'), 'service list opens');
    const actions = await box(page, '.mnav-actions');
    assert(actions.bottom <= 844 + 1, 'Book stays on screen in the drawer');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#mobile-navigation.hidden', { state: 'attached' });
    assert(await page.evaluate(() => document.activeElement.id) === 'mobile-menu-toggle', 'focus back on toggle');
    await page.click('#mobile-menu-toggle');
    await page.click('#mobile-menu-close');
    await page.waitForSelector('#mobile-navigation.hidden', { state: 'attached' });
    await page.click('#mobile-menu-toggle');
    await page.click('#mobile-navigation .mnav-group summary');
    await page.click('#mobile-navigation .mnav-group a[href="/reviews/"]');
    await page.waitForURL('**/reviews/');
    assert(await page.isHidden('#mobile-navigation'), 'menu closed after navigating');
    await context.close();
  },
  '05 Keyboard navigation': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1440, height: 900 });
    await page.goto(BASE + '/contact-us/');
    // max 24: the utility bar ticker puts its links and pause button before the header (plan of 21-dic).
    const tabTo = async (predicate, max = 24) => { for (let i = 0; i < max; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(predicate)) return true; } return false; };
    assert(await tabTo(() => document.activeElement.matches('a[href="#main-content"]'), 2), 'skip link first');
    assert(await tabTo(() => document.activeElement.id === 'solutions-toggle'), 'reach Services');
    assert(!(await page.$('#solutions-dropdown[data-open]')), 'focus alone does not open it');
    await page.keyboard.press('ArrowDown');
    await page.waitForSelector('#solutions-dropdown[data-open]');
    assert(await page.evaluate(() => document.activeElement.getAttribute('role') === 'tab'), 'ArrowDown moves into the goals');
    await page.keyboard.press('Escape');
    assert(await page.evaluate(() => document.activeElement.id === 'solutions-toggle'), 'Escape returns to Services');
    assert(!(await page.$('#solutions-dropdown[data-open]')), 'Escape closes');
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
    assert(outline !== 'none', 'visible focus');
    await context.close();
  },
  '06 Desktop header compacts on scroll': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1440, height: 900 });
    await page.goto(BASE + '/');
    assert(await state(page) === 'top', 'starts at top');
    await scrollAndSettle(page, 30);
    assert(await state(page) === 'top', 'no change under 48px');
    await scrollAndSettle(page, 900);
    assert(await state(page) === 'compact', 'compact after scrolling');
    await page.waitForTimeout(300); // transition 220ms
    const h = await box(page, '[data-site-header]');
    assert(Math.abs(h.bottom - 61) <= 1, `visible bar 60px + border, got ${h.bottom}`);
    assert(await page.isVisible('.site-cta') && await page.isVisible('#solutions-toggle'), 'links and CTA stay');
    assert((await box(page, '.logo-badge')).top >= -0.5, 'compact badge not cut at the top');
    await context.close();
  },
  '07 Desktop header restores at the top': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1440, height: 900 });
    await page.goto(BASE + '/');
    await scrollAndSettle(page, 1200);
    await scrollAndSettle(page, 20);
    assert(await state(page) === 'compact', 'hysteresis: still compact at 20px');
    await scrollAndSettle(page, 0);
    assert(await state(page) === 'top', 'top again');
    await page.waitForTimeout(300);
    const u = await box(page, '.utility-bar');
    const h = await box(page, '[data-site-header]');
    assert(u.top === 0 && u.height === 30 && Math.abs(h.top - 30) <= 0.5 && h.height === 73, `utility ${JSON.stringify(u)} header ${JSON.stringify(h)}`);
    await context.close();
  },
  '08 Phone header hides when scrolling down': async (browser) => {
    const { context, page } = await newPage(browser, { width: 375, height: 667 });
    await page.goto(BASE + '/about-us/');
    await scrollAndSettle(page, 60);
    assert(await state(page) !== 'hidden', 'not hidden while the header is still in place');
    await scrollAndSettle(page, 600);
    assert(await state(page) === 'hidden', 'hidden after reading down');
    await page.waitForTimeout(300);
    assert((await box(page, '[data-site-header]')).bottom <= 0, 'off screen');
    await scrollAndSettle(page, 605);
    assert(await state(page) === 'hidden', 'a 5px move up does not bring it back');
    await context.close();
  },
  '09 Phone header returns when scrolling up': async (browser) => {
    const { context, page } = await newPage(browser, { width: 375, height: 667 });
    await page.goto(BASE + '/about-us/');
    await scrollAndSettle(page, 900);
    await scrollAndSettle(page, 870);
    assert(await state(page) === 'scrolled', 'back after 30px up');
    await page.waitForTimeout(300);
    assert(Math.abs((await box(page, '[data-site-header]')).top) <= 0.5, 'at the top edge');
    await scrollAndSettle(page, 1400);
    await page.keyboard.press('Shift+Tab');
    await scrollAndSettle(page, 0);
    assert(await state(page) === 'top', 'top state at the top');
    await context.close();
  },
  '10 Phone bottom bar': async (browser) => {
    const { context, page } = await newPage(browser, { width: 393, height: 852 });
    await page.goto(BASE + '/reviews/');
    const bar = await box(page, '[data-site-bar]');
    assert(bar.height <= 60 && Math.abs(bar.bottom - 852) <= 0.5, `bar ${bar.height}px at ${bar.bottom}`);
    for (const sel of ['.site-bar-call', '.site-bar-book']) { const b = await box(page, sel); assert(b.height >= 44 && b.width >= 44, sel + ' target ≥44'); }
    await scrollAndSettle(page, 1e6);
    const footerEnd = await page.evaluate(() => document.querySelector('footer').getBoundingClientRect().bottom);
    assert(footerEnd <= bar.top + 1, `footer ends above the bar (${footerEnd} vs ${bar.top})`);
    await context.close();
    const wide = await newPage(browser, { width: 768, height: 1024 });
    await wide.page.goto(BASE + '/reviews/');
    assert(await wide.page.isHidden('[data-site-bar]'), 'no bottom bar from 640px');
    await wide.context.close();
  },
  '11 Booking CTA': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1280, height: 800 });
    await page.goto(BASE + '/about-us/');
    assert(await page.getAttribute('.site-cta', 'href') === '/contact-us/#book-consultation', 'CTA goes to the booking card');
    await page.click('.site-cta');
    await page.waitForURL('**/contact-us/#book-consultation');
    await page.waitForFunction(() => document.getElementById('book-consultation')?.getBoundingClientRect().top < innerHeight);
    const top = await page.evaluate(() => document.getElementById('book-consultation').getBoundingClientRect().top);
    const header = await box(page, '[data-site-header]');
    assert(top >= header.bottom - 1, `card not under the header (${top} vs ${header.bottom})`);
    await page.goto(BASE + '/');
    assert(await page.getAttribute('.site-cta', 'href') === '#book-consultation', 'home books in place');
    assert(await page.$('#book-consultation'), 'home has the card');
    await context.close();
  },
  '12 Call buttons': async (browser) => {
    const { context, page } = await newPage(browser, { width: 375, height: 812 });
    await page.goto(BASE + '/services/credit-repair/');
    assert(await page.getAttribute('.site-bar-call', 'href') === 'tel:+17862205838', 'bar call');
    assert((await page.getAttribute('.site-bar-call', 'aria-label')).includes('(786) 220-5838'), 'labelled');
    await page.click('#mobile-menu-toggle');
    assert(await page.isVisible('.mnav-actions a[href="tel:+17862205838"]'), 'menu call');
    await context.close();
  },
  '13 Navigation routes resolve': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1440, height: 900 });
    const seen = new Map();
    for (const path of pages) {
      await page.goto(BASE + path);
      const hrefs = await page.$$eval('.utility-bar a, [data-site-header] a, #mobile-navigation a, [data-site-bar] a', (as) => as.map((a) => a.getAttribute('href')));
      for (const href of hrefs) if (!seen.has(href)) seen.set(href, path);
    }
    const bad = [];
    for (const [href, from] of seen) {
      if (/^(tel:|mailto:|https?:)/.test(href)) { if (href.startsWith('tel:') && href !== 'tel:+17862205838') bad.push(href); continue; }
      const url = new URL(href, BASE + from);
      const response = await fetch(url.href, { redirect: 'manual' });
      if (response.status !== 200) { bad.push(`${href} (${response.status}) from ${from}`); continue; }
      if (url.hash) {
        const html = await response.text();
        if (!html.includes(`id="${url.hash.slice(1)}"`)) bad.push(`${href}: no #${url.hash.slice(1)} on ${url.pathname}`);
      }
    }
    assert(bad.length === 0, bad.join('; '));
    record(browser.engine, '13 Navigation routes resolve', 'PASS', `${seen.size} distinct hrefs on ${pages.length} pages`);
    await context.close();
    return 'recorded';
  },
  '14 No horizontal overflow': async (browser) => {
    const widths = [320, 360, 375, 390, 393, 400, 414, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920, 2560];
    const bad = [];
    for (const width of widths) {
      const { context, page } = await newPage(browser, { width, height: 800 });
      for (const path of ['/', '/services/debts-negotiation/']) {
        await page.goto(BASE + path);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (over > 0) bad.push(`${width}${path}: ${over}px`);
        if (width < 1280) {
          await page.click('#mobile-menu-toggle');
          const navOver = await page.$eval('.mnav', (n) => n.scrollWidth - n.clientWidth);
          if (navOver > 0) bad.push(`${width} menu: ${navOver}px`);
          await page.keyboard.press('Escape');
        }
      }
      await context.close();
    }
    assert(bad.length === 0, bad.join('; '));
  },
  // The still utility bar (reduced motion, no JavaScript) keeps the one-line, centred layout; the ticker is checked in 19–22.
  '15 No overlaps, one-line still utility bar': async (browser) => {
    const widths = [320, 360, 375, 390, 393, 400, 414, 430, 480, 600, 768, 820, 1024, 1279, 1280, 1366, 1440, 1536, 1920, 2560];
    const bad = [];
    for (const width of widths) {
      const { context, page } = await newPage(browser, { width, height: 800 }, { reducedMotion: 'reduce' });
      await page.goto(BASE + '/contact-us/');
      const r = await page.evaluate(() => {
        const rect = (el) => el && el.getClientRects().length ? el.getBoundingClientRect() : null;
        const list = document.querySelector('.ub-list');
        const items = [...list.children].filter((li) => li.getClientRects().length).map((li) => li.getBoundingClientRect());
        const mid = (b) => b.top + b.height / 2;
        const oneLine = items.every((b) => Math.abs(mid(b) - mid(items[0])) < 1 && b.height <= 30);
        // Symmetric: the visible items sit centred in the bar (±2px).
        const centreOff = Math.abs((items[0].left + items.at(-1).right) / 2 - innerWidth / 2);
        const parts = ['.site-brand', '.logo-badge', '.site-nav-left', '.site-nav-right', '.site-phone', '.lang-pill', '.site-cta', '.site-burger'].map((s) => [s, rect(document.querySelector(s))]).filter(([, b]) => b && b.width);
        const overlaps = [];
        for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
          const [a, A] = parts[i]; const [b, B] = parts[j];
          if (A.left < B.right - 0.5 && B.left < A.right - 0.5 && A.top < B.bottom && B.top < A.bottom) overlaps.push(a + '×' + b);
        }
        const header = rect(document.querySelector('[data-site-header]'));
        const outside = parts.filter(([s]) => s !== '.logo-badge').filter(([, b]) => b.top < header.top - 0.5 || b.bottom > header.bottom + 0.5 || b.right > innerWidth).map(([s]) => s);
        return { utility: rect(document.querySelector('.utility-bar')).height, leadClipped: list.scrollWidth > list.clientWidth + 1 || !oneLine, centreOff, overlaps, outside };
      });
      if (r.utility > 30) bad.push(`${width}: utility ${r.utility}px`);
      if (r.leadClipped) bad.push(`${width}: utility text cut or wrapped`);
      if (r.centreOff > 2) bad.push(`${width}: utility bar off centre by ${r.centreOff.toFixed(1)}px`);
      if (r.overlaps.length) bad.push(`${width}: ${r.overlaps}`);
      if (r.outside.length) bad.push(`${width}: outside header ${r.outside}`);
      await context.close();
    }
    assert(bad.length === 0, bad.join('; '));
  },
  '16 Menu, booking card and text fields move the bar away': async (browser) => {
    const { context, page } = await newPage(browser, { width: 375, height: 812 });
    await page.goto(BASE + '/about-us/');
    assert(!(await page.$('[data-site-bar][data-off]')), 'bar on at start');
    await page.click('#mobile-menu-toggle');
    assert(await page.$('[data-site-bar][data-off]'), 'bar away while the menu is open');
    await page.keyboard.press('Escape');
    assert(!(await page.$('[data-site-bar][data-off]')), 'bar back after closing');
    await page.evaluate(() => { const i = document.createElement('input'); i.id = 'probe'; document.querySelector('main').prepend(i); });
    await page.focus('#probe');
    assert(await page.$('[data-site-bar][data-off]'), 'bar away while typing');
    await scrollAndSettle(page, 900);
    assert(await state(page) !== 'hidden', 'header holds still while typing');
    await page.evaluate(() => document.activeElement.blur());
    await page.waitForFunction(() => !document.querySelector('[data-site-bar][data-off]'));
    await page.goto(BASE + '/contact-us/');
    await page.evaluate(() => document.getElementById('book-consultation').scrollIntoView({ behavior: 'instant' }));
    await page.waitForSelector('[data-site-bar][data-off]', { state: 'attached' });
    assert(await page.evaluate(() => document.querySelector('[data-site-bar]').inert), 'inert while away');
    await context.close();
  },
  '17 Reduced motion': async (browser) => {
    const { context, page } = await newPage(browser, { width: 375, height: 667 }, { reducedMotion: 'reduce' });
    await page.goto(BASE + '/about-us/');
    const durations = await page.$eval('[data-site-header]', (el) => getComputedStyle(el).transitionDuration);
    assert(durations.split(',').every((d) => parseFloat(d) === 0), 'no header transition: ' + durations);
    await scrollAndSettle(page, 900);
    assert(await state(page) === 'hidden', 'still hides (instantly)');
    assert((await box(page, '[data-site-header]')).bottom <= 0, 'gone without animating');
    await context.close();
  },
  '18 Resources and language menus': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1440, height: 900 });
    await page.goto(BASE + '/');
    // Resources: click opens, under the header, Reviews and FAQ; one menu at a time; click outside closes.
    await page.click('#resources-toggle');
    await page.waitForSelector('#resources-menu[data-open]');
    assert(await page.getAttribute('#resources-toggle', 'aria-expanded') === 'true', 'aria-expanded true');
    const items = await page.$$eval('#resources-menu a', (as) => as.map((a) => a.textContent.trim() + ' ' + a.getAttribute('href')));
    assert(JSON.stringify(items) === JSON.stringify(['Reviews /reviews/', 'FAQ /#faq']), 'items: ' + items);
    await page.waitForTimeout(250);
    const header = await box(page, '[data-site-header]');
    const panel = await box(page, '#resources-menu');
    const badge = await box(page, '.logo-badge');
    assert(panel.top >= header.bottom - 1, 'panel under the header');
    assert(panel.right <= badge.left + 1, `panel stays left of the logo (${panel.right} vs ${badge.left})`);
    await page.click('#solutions-toggle');
    await page.waitForSelector('#solutions-dropdown[data-open]');
    assert(!(await page.$('#resources-menu[data-open]')), 'opening Services closes Resources');
    await page.click('#resources-toggle');
    assert(!(await page.$('#solutions-dropdown[data-open]')), 'opening Resources closes Services');
    await page.mouse.click(5, 600);
    await page.waitForFunction(() => !document.querySelector('#resources-menu[data-open]'));
    // Keyboard: ArrowDown opens and focuses the first link, arrows move, Escape closes and returns focus.
    await page.focus('#resources-toggle');
    await page.keyboard.press('ArrowDown');
    assert(await page.evaluate(() => document.activeElement.getAttribute('href')) === '/reviews/', 'ArrowDown → Reviews');
    await page.keyboard.press('ArrowDown');
    assert(await page.evaluate(() => document.activeElement.getAttribute('href')) === '/#faq', 'ArrowDown → FAQ');
    await page.keyboard.press('Escape');
    assert(await page.evaluate(() => document.activeElement.id) === 'resources-toggle', 'Escape returns focus');
    assert(!(await page.$('#resources-menu[data-open]')), 'Escape closes');
    await page.goto(BASE + '/reviews/');
    assert(await page.evaluate(() => document.getElementById('resources-toggle').classList.contains('is-current')), 'Resources marked on Reviews');
    // Language: hidden until the Spanish pages exist; when built with SITE_LANG_SWITCH=1 it works like Resources.
    const lang = await page.$('#lang-toggle');
    if (!lang) {
      assert(await page.$$eval('a[href^="/es/"]', (as) => as.length) === 0, 'no links to /es/ while the switch is off');
    } else {
      await page.click('#lang-toggle');
      await page.waitForSelector('#lang-menu[data-open]');
      await page.waitForTimeout(250);
      const menu = await box(page, '#lang-menu');
      const pill = await box(page, '#lang-toggle');
      assert(Math.abs(menu.right - pill.right) <= 1, 'language menu aligned to the pill');
      assert(await page.getAttribute('#lang-menu a[hreflang="es"]', 'href') === '/es/reviews/', 'Spanish link keeps the page');
    }
    await context.close();
  },


  // Utility bar ticker (plan of 21-dic).
  '19 Ticker: same height, one line, loop built for assistive tech': async (browser) => {
    const bad = [];
    for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
      const { context, page } = await newPage(browser, { width, height: 800 });
      await page.goto(BASE + '/contact-us/');
      await page.waitForSelector('.utility-bar[data-ticker="on"]');
      const r = await page.evaluate(() => {
        const bar = document.querySelector('.utility-bar');
        const lists = [...bar.querySelectorAll('.ub-list')];
        const rail = bar.querySelector('.ub-rail');
        const toggle = bar.querySelector('[data-ub-toggle]');
        const b = bar.getBoundingClientRect();
        const t = toggle.getBoundingClientRect();
        const items = [...lists[0].children].map((li) => li.getBoundingClientRect());
        return {
          height: b.height, lists: lists.length, cloneHidden: lists[1]?.getAttribute('aria-hidden') === 'true' && lists[1]?.inert === true,
          railHalf: Math.abs(rail.scrollWidth - 2 * lists[0].offsetWidth), oneLine: items.every((i) => i.height <= 30 && Math.abs(i.top + i.height / 2 - items[0].top - items[0].height / 2) < 1),
          toggle: [t.width, t.height, t.top >= b.top && t.bottom <= b.bottom && t.right <= innerWidth], overflow: document.documentElement.scrollWidth > innerWidth,
          ids: lists[1] ? lists[1].querySelectorAll('[id]').length : 0,
        };
      });
      const want = width >= 1280 ? 30 : 28;
      if (r.height !== want) bad.push(`${width}: bar ${r.height}px, want ${want}`);
      if (r.lists !== 2 || !r.cloneHidden) bad.push(`${width}: clone missing or not hidden from assistive tech`);
      if (r.ids) bad.push(`${width}: clone repeats ids`);
      if (r.railHalf > 1) bad.push(`${width}: rail is not two equal halves (${r.railHalf}px off)`);
      if (!r.oneLine) bad.push(`${width}: an item wraps`);
      if (r.toggle[0] < 24 || r.toggle[1] < 24 || !r.toggle[2]) bad.push(`${width}: pause button ${r.toggle}`);
      if (r.overflow) bad.push(`${width}: page overflows horizontally`);
      await context.close();
    }
    assert(bad.length === 0, bad.join('; '));
  },
  '20 Ticker moves and pauses (hover, button, visit)': async (browser) => {
    const { context, page } = await newPage(browser, { width: 1440, height: 900 });
    await page.goto(BASE + '/about-us/');
    await page.waitForSelector('.utility-bar[data-ticker="on"]');
    await page.mouse.move(700, 600); // Playwright's pointer starts at 0,0, over the bar
    const x = () => page.$eval('.ub-rail', (el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    const moved = async () => { const a = await x(); await page.waitForTimeout(400); return Math.abs((await x()) - a); };
    assert(await moved() > 5, 'moves');
    await page.hover('.ub-viewport');
    await page.waitForTimeout(100);
    assert(await moved() < 0.5, 'pauses on hover');
    await page.mouse.move(700, 600);
    assert(await moved() > 5, 'moves again after hover');
    await page.click('[data-ub-toggle]');
    await page.mouse.move(700, 600);
    assert(await page.getAttribute('[data-ub-toggle]', 'aria-pressed') === 'true', 'aria-pressed true');
    assert(await moved() < 0.5, 'paused by the button');
    await page.goto(BASE + '/reviews/');
    await page.mouse.move(700, 620);
    assert(await page.$eval('.utility-bar', (el) => el.hasAttribute('data-paused')), 'pause lasts for the visit');
    await page.click('[data-ub-toggle]');
    await page.mouse.move(700, 600);
    assert(await page.getAttribute('[data-ub-toggle]', 'aria-pressed') === 'false', 'aria-pressed false');
    assert(await moved() > 5, 'plays again');
    assert(page.errors.length === 0, page.errors.join('; '));
    await context.close();
  },
  '21 Ticker keyboard: each link once, in view, paused': async (browser) => {
    const { context, page } = await newPage(browser, { width: 375, height: 812 });
    await page.goto(BASE + '/about-us/');
    await page.waitForSelector('.utility-bar[data-ticker="on"]');
    const links = await page.$$eval('.utility-bar a', (as) => as.filter((a) => !a.closest('[inert]')).length);
    const seen = [];
    await page.keyboard.press('Tab'); // skip link
    for (let i = 0; i < links + 1; i++) {
      await page.keyboard.press('Tab');
      const r = await page.evaluate(() => {
        const el = document.activeElement;
        const bar = document.querySelector('.utility-bar');
        if (!bar.contains(el)) return null;
        const b = el.getBoundingClientRect();
        const before = new DOMMatrix(getComputedStyle(bar.querySelector('.ub-rail')).transform).m41;
        return { label: el.dataset.ubToggle !== undefined ? 'toggle' : el.closest('[data-ub]').dataset.ub, inView: b.left >= 0 && b.right <= innerWidth + 1, scroll: bar.querySelector('.ub-viewport').scrollLeft, before };
      });
      if (!r) break;
      await page.waitForTimeout(150);
      const after = await page.$eval('.ub-rail', (el) => new DOMMatrix(getComputedStyle(el).transform).m41);
      assert(r.label === 'toggle' || r.inView, `${r.label} focused out of view`);
      assert(r.scroll === 0 || r.label === 'toggle', `${r.label}: viewport scrolled ${r.scroll}px`);
      if (r.label !== 'toggle') assert(Math.abs(after - r.before) < 0.5, `${r.label}: still moving while focused`);
      seen.push(r.label);
    }
    assert(seen.length === links + 1 && seen.at(-1) === 'toggle', 'tab order: ' + seen.join(','));
    assert(new Set(seen).size === seen.length, 'a link is reached twice: ' + seen.join(','));
    await context.close();
  },
  '22 Ticker stays still for reduced motion, the accessibility panel and no JavaScript': async (browser) => {
    const still = async (page, why) => {
      const r = await page.evaluate(() => {
        const bar = document.querySelector('.utility-bar');
        return { mode: bar.dataset.ticker || '', lists: bar.querySelectorAll('.ub-list').length, toggle: bar.querySelector('[data-ub-toggle]').hidden,
          moving: bar.querySelector('.ub-rail').getAnimations?.().length || 0, keys: [...bar.querySelectorAll('.ub-item')].filter((li) => li.getClientRects().length).map((li) => li.dataset.ub) };
      });
      assert(r.mode !== 'on' && r.lists === 1 && r.toggle && !r.moving, `${why}: ${JSON.stringify(r)}`);
      assert(r.keys.every((k) => ['consultations', 'guidance', 'office'].includes(k)) && r.keys.length >= 2, `${why}: shows ${r.keys}`);
    };
    let { context, page } = await newPage(browser, { width: 1440, height: 900 }, { reducedMotion: 'reduce' });
    await page.goto(BASE + '/');
    await still(page, 'system reduced motion');
    await context.close();
    ({ context, page } = await newPage(browser, { width: 1440, height: 900 }));
    await page.goto(BASE + '/');
    await page.evaluate(() => localStorage.setItem('ic_a11y_v1', JSON.stringify({ motion: 1 })));
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await still(page, 'panel setting on load');
    await page.evaluate(() => localStorage.removeItem('ic_a11y_v1'));
    await page.reload();
    await page.waitForSelector('.utility-bar[data-ticker="on"]');
    await page.evaluate(() => document.documentElement.classList.add('a11y-motion'));
    await page.waitForTimeout(50);
    await still(page, 'panel switched on while open');
    await page.evaluate(() => document.documentElement.classList.remove('a11y-motion'));
    await page.waitForSelector('.utility-bar[data-ticker="on"]');
    assert(page.errors.length === 0, page.errors.join('; '));
    await context.close();
    ({ context, page } = await newPage(browser, { width: 1440, height: 900 }, { javaScriptEnabled: false }));
    await page.goto(BASE + '/');
    await still(page, 'no JavaScript');
    await context.close();
  },
};

const engines = (process.env.BROWSERS || 'chromium,firefox,webkit').split(',');
for (const engine of engines) {
  let browser;
  try { browser = await playwright[engine].launch(); } catch (error) {
    for (const name of Object.keys(tests)) record(engine, name, 'NOT TESTED', 'browser not installed here');
    continue;
  }
  browser.engine = engine;
  for (const [name, run] of Object.entries(tests)) {
    try {
      const out = await run(browser);
      if (out !== 'recorded') record(engine, name, 'PASS');
    } catch (error) {
      record(engine, name, 'FAIL', String(error.message).split('\n')[0].slice(0, 300));
    }
  }
  await browser.close();
}
server.close();
for (const r of results) console.log(`${r.status.padEnd(10)} ${r.engine.padEnd(9)} ${r.name}${r.note ? ' — ' + r.note : ''}`);
const failed = results.filter((r) => r.status === 'FAIL').length;
const passed = results.filter((r) => r.status === 'PASS').length;
console.log(`\n${passed} PASS · ${failed} FAIL · ${results.length - passed - failed} NOT TESTED`);
process.exit(failed ? 1 : 0);
