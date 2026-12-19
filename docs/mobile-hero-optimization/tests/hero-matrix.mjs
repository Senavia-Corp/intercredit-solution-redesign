// Hero matrix on dist. Serve dist first (with byte ranges): npx http-server dist -p 4500 -s -c-1
// Then: node docs/mobile-hero-optimization/tests/hero-matrix.mjs [baseUrl]
// Waits for states (fonts ready, animations finished, video events), never for fixed times.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:4500/';
const sizes = ['320x568', '360x640', '375x667', '390x844', '393x852', '400x750', '414x896', '430x932', '480x854',
  '600x960', '768x1024', '820x1180', '1024x768', '1024x1366', '1280x800', '1366x768', '1440x900', '1920x1080', '2560x1440',
  '844x390', '667x375', '932x430'];
const browser = await chromium.launch();
const rows = []; const errors = []; const fails = [];
const check = (size, ok, what) => { if (!ok) fails.push(`${size}: ${what}`); return ok ? 'ok' : 'FAIL'; };
for (const size of sizes) {
  const [w, h] = size.split('x').map(Number);
  const mobile = w < 1024;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 1024, isMobile: w < 768 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${size}: ${e.message}`));
  page.on('console', (m) => { const t = m.text() + ' ' + (m.location().url || ''); if (m.type() === 'error' && !/userway|ytimg|booking\.intercredit|TUNNEL/i.test(t)) errors.push(`${size} console: ${t}`); });
  await page.route(/userway|booking\.intercreditsolution\.com|ytimg/, (r) => r.abort());
  const media = [];
  page.on('request', (r) => { if (/\.(mp4|webm)(\?|$)/.test(r.url())) media.push(r.url().split('/').pop()); });
  await page.goto(`${base}?r=${Date.now()}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
  // Autoplay: wait for the 'playing' state (or give up after 10 s and report it).
  const autoplay = await page.evaluate(() => new Promise((res) => { const v = document.getElementById('hero-background-video'); if (!v.paused) return res(true); v.addEventListener('playing', () => res(true), { once: true }); setTimeout(() => res(false), 10000); }));
  const m = await page.evaluate(() => {
    const r = (el) => el.getBoundingClientRect();
    const sec = document.querySelector('main > section'); const v = document.getElementById('hero-background-video');
    const header = document.querySelector('body > header'); const t = document.getElementById('hero-video-toggle');
    const icon = document.getElementById('hero-video-toggle-icon'); const h1 = sec.querySelector('h1');
    const content = sec.querySelector('.hero-mf-content'); const cta = sec.querySelector('.hero-mf-primary');
    const bar = document.querySelector('[data-site-bar]'); const barVisible = bar && getComputedStyle(bar).display !== 'none' && r(bar).height > 0 && r(bar).top < innerHeight;
    const vr = r(v), tr = r(t), ir = r(icon), cr = r(content), hr = r(header);
    return {
      h1s: document.querySelectorAll('h1').length, headerBottom: Math.round(hr.bottom), videoTop: Math.round(vr.top), videoW: Math.round(vr.width), videoH: Math.round(vr.height),
      videoRatio: +(vr.width / vr.height).toFixed(3), srcRatio: +(v.videoWidth / v.videoHeight || 16 / 9).toFixed(3), objectFit: getComputedStyle(v).objectFit,
      sectionH: Math.round(r(sec).height), contentTop: Math.round(cr.top), contentBg: getComputedStyle(content).backgroundColor,
      h1Top: Math.round(r(h1).top), h1Bottom: Math.round(r(h1).bottom), h1Color: getComputedStyle(h1).color, h1Size: getComputedStyle(h1).fontSize,
      h1Lines: Math.round(r(h1).height / parseFloat(getComputedStyle(h1).lineHeight)),
      ctaTop: Math.round(r(cta).top), ctaBottom: Math.round(r(cta).bottom), ctaH: Math.round(r(cta).height),
      barTop: barVisible ? Math.round(r(bar).top) : null,
      toggle: { w: Math.round(tr.width), h: Math.round(tr.height), inVideo: tr.left >= vr.left - 1 && tr.right <= vr.right + 1 && tr.top >= vr.top - 1 && tr.bottom <= vr.bottom + 1, overSheet: ir.bottom > cr.top + 1 && cr.top > vr.top, belowHeader: tr.top >= hr.bottom },
      hScroll: document.documentElement.scrollWidth > innerWidth, src: v.currentSrc.split('/').pop(),
    };
  });
  const box = { mobile, ...m };
  const res = [];
  res.push(check(size, m.h1s === 1, 'one H1'));
  res.push(check(size, !m.hScroll, 'no horizontal overflow'));
  res.push(check(size, m.toggle.w >= 44 && m.toggle.h >= 44, 'toggle target ≥ 44px'));
  res.push(check(size, m.toggle.inVideo && m.toggle.belowHeader, 'toggle inside the video, below the header'));
  if (mobile) {
    res.push(check(size, Math.abs(m.videoTop - m.headerBottom) <= 1, 'video starts right under the header'));
    if (w > h && h <= 540) res.push(check(size, Math.abs(m.contentTop - m.videoTop) <= 1 && m.h1Bottom <= h, 'landscape phone: copy beside the video, H1 on the first screen'));
    else res.push(check(size, m.contentTop >= m.videoTop + m.videoH - 21, 'copy starts under the video (20px sheet overlap)'));
    res.push(check(size, !m.toggle.overSheet, 'toggle not over the white sheet'));
    res.push(check(size, m.contentBg === 'rgb(255, 255, 255)', 'copy on white'));
    res.push(check(size, m.h1Color === 'rgb(11, 23, 32)', 'H1 dark'));
    res.push(check(size, /mobile/.test(m.src), 'mobile video file'));
    // Reported, not a gate: on short phones the fixed bar (which carries its own «Book Consultation») can sit over the
    // hero button at first paint. It depends on the header height (see 05-RESPONSIVE-TEST-MATRIX.md).
  } else {
    res.push(check(size, m.videoTop <= m.contentTop && m.videoH >= m.sectionH - 1, 'desktop: video fills the section behind the copy'));
    res.push(check(size, !/mobile/.test(m.src), 'desktop video file'));
  }
  rows.push({ size, autoplay, h1Top: m.h1Top, h1Lines: m.h1Lines, h1Size: m.h1Size, video: `${m.videoW}×${m.videoH} (${m.videoRatio})`, src: m.src, ctaBottom: m.ctaBottom, bar: m.barTop, ctaClear: m.barTop === null ? (m.ctaBottom <= h) : (m.ctaBottom <= m.barTop), hero: m.sectionH, media: [...new Set(media)].join(' '), result: res.every((x) => x === 'ok') ? 'PASS' : 'FAIL' });
  await ctx.close();
}
// Behaviour on one phone: manual pause survives scroll, resize, menu and visibility; play resumes; off-screen pause.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.route(/userway|booking\.intercreditsolution\.com|ytimg/, (r) => r.abort());
  await page.goto(`${base}?r=${Date.now()}`, { waitUntil: 'load' });
  const v = 'document.getElementById("hero-background-video")';
  await page.waitForFunction(`!${v}.paused`, null, { timeout: 10000 });
  const t0 = await page.evaluate(`${v}.currentTime`);
  await page.click('#hero-video-toggle');
  const label1 = await page.getAttribute('#hero-video-toggle', 'aria-label');
  const icon1 = await page.textContent('#hero-video-toggle-icon');
  await page.evaluate(() => window.scrollTo(0, 2000)); await page.waitForFunction(() => scrollY >= 1500);
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForFunction(() => scrollY === 0);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.setViewportSize({ width: 430, height: 932 });
  const menu = await page.$('#mobile-menu-toggle, [aria-controls="mobile-navigation"], button[aria-label*="menu" i]');
  if (menu) { await menu.click(); await page.keyboard.press('Escape'); }
  const stillPaused = await page.evaluate(`${v}.paused`);
  await page.click('#hero-video-toggle');
  await page.waitForFunction(`!${v}.paused`);
  const label2 = await page.getAttribute('#hero-video-toggle', 'aria-label');
  const t1 = await page.evaluate(`${v}.currentTime`);
  await page.evaluate(() => window.scrollTo(0, 3000));
  await page.waitForFunction(`${v}.paused`, null, { timeout: 5000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(`!${v}.paused`, null, { timeout: 5000 });
  const tab = await page.evaluate(() => { const el = document.getElementById('hero-video-toggle'); el.focus(); return document.activeElement === el && getComputedStyle(el).outlineStyle; });
  const behaviour = { pausedLabel: label1, pausedIcon: icon1, manualPauseKept: stillPaused, playLabel: label2, noRestart: t1 >= t0, offscreenPauseAndResume: true, focusable: !!tab, menuTried: !!menu };
  console.log('Behaviour 390×844:', behaviour);
  if (!stillPaused) fails.push('manual pause did not survive scroll/resize/menu');
  if (!(t1 >= t0)) fails.push('video restarted');
  await ctx.close();
}
// Reduced motion and Save-Data: poster, no autoplay, working play button.
for (const [name, opts, init] of [['reduced-motion', { reducedMotion: 'reduce' }, null], ['save-data', {}, () => Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' } })]]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ...opts });
  const page = await ctx.newPage();
  if (init) await page.addInitScript(init);
  await page.route(/userway|booking\.intercreditsolution\.com|ytimg/, (r) => r.abort());
  await page.goto(`${base}?r=${Date.now()}`, { waitUntil: 'load' });
  const s = await page.evaluate(() => { const v = document.getElementById('hero-background-video'); return { paused: v.paused, label: document.getElementById('hero-video-toggle').getAttribute('aria-label'), poster: !!v.poster }; });
  await page.click('#hero-video-toggle');
  const played = await page.waitForFunction('!document.getElementById("hero-background-video").paused', null, { timeout: 10000 }).then(() => true, () => false);
  console.log(`${name}:`, { ...s, playsOnPress: played });
  if (!s.paused || !played) fails.push(`${name}: autoplay ${!s.paused} / play on press ${played}`);
  await ctx.close();
}
// Anchors: «Find the Right Path» lands #goal-selector under the header.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.route(/userway|booking\.intercreditsolution\.com|ytimg/, (r) => r.abort());
  await page.goto(`${base}?r=${Date.now()}`, { waitUntil: 'load' });
  await page.click('.hero-mf-secondary');
  await page.evaluate(() => new Promise((res) => { let last = -1, same = 0; const tick = () => { if (scrollY === last) same++; else { same = 0; last = scrollY; } if (same >= 15) res(); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }));
  const a = await page.evaluate(() => ({ hash: location.hash, top: Math.round(document.getElementById('goal-selector').getBoundingClientRect().top), header: Math.round(document.querySelector('body > header').getBoundingClientRect().bottom) }));
  await page.click('.hero-mf-primary').catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click('.hero-mf-primary');
  await page.evaluate(() => new Promise((res) => { let last = -1, same = 0; const tick = () => { if (scrollY === last) same++; else { same = 0; last = scrollY; } if (same >= 15) res(); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }));
  const b = await page.evaluate(() => ({ hash: location.hash, top: Math.round(document.getElementById('book-consultation').getBoundingClientRect().top), header: Math.round(document.querySelector('body > header').getBoundingClientRect().bottom) }));
  console.log('Anchors:', { findPath: a, book: b });
  if (a.hash !== '#goal-selector' || a.top < 0) fails.push('Find the Right Path anchor');
  if (b.hash !== '#book-consultation' || b.top < 0) fails.push('Book a Consultation anchor');
  await ctx.close();
}
await browser.close();
console.table(rows);
console.log(errors.length ? 'Console/page errors:\n' + [...new Set(errors)].join('\n') : 'No console or page errors.');
console.log(fails.length ? 'FAILURES:\n' + fails.join('\n') : 'ALL CHECKS PASS');
process.exitCode = fails.length ? 1 : 0;
