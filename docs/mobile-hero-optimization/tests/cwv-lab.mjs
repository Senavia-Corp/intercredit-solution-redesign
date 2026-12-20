// Uso: node docs/mobile-hero-optimization/tests/cwv-lab.mjs AFTER http://localhost:4500/ 3  (dist servido con http-server)
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const [label, url, runs = 3] = process.argv.slice(2);
const b = await chromium.launch(); const out = [];
for (const [name, w, h, throttle] of [['mobile 390×844 slow 4G, CPU 4×', 390, 844, true], ['mobile 390×844 no throttle', 390, 844, false], ['desktop 1440×900 no throttle', 1440, 900, false]]) {
  const res = [];
  for (let i = 0; i < runs; i++) {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768 }); const p = await c.newPage();
    await p.route(/userway|booking\.intercredit|ytimg/, r => r.abort());
    const cdp = await c.newCDPSession(p);
    if (throttle) { await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
    let mediaBytes = 0; const mediaReq = [];
    p.on('requestfinished', async r => { if (/\.(mp4|webm)/.test(r.url())) { const s = await r.sizes().catch(() => null); mediaBytes += s ? s.responseBodySize : 0; mediaReq.push(r.url().split('/').pop()); } });
    await p.addInitScript(() => {
      window.__lcp = 0; window.__lcpEl = ''; window.__cls = 0; window.__inp = 0;
      new PerformanceObserver(l => { for (const e of l.getEntries()) { window.__lcp = e.startTime; window.__lcpEl = (e.element?.tagName || '') + '.' + (e.element?.className || '').toString().split(' ')[0] + (e.url ? ' ' + e.url.split('/').pop() : ''); } }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId) window.__inp = Math.max(window.__inp, e.duration); }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    });
    await p.goto(`${url}?r=${Date.now()}`, { waitUntil: 'load', timeout: 120000 });
    await p.waitForTimeout(throttle ? 6000 : 2500); // settle window for LCP/CLS after load (measurement window, not a UI state)
    await p.click('#hero-video-toggle'); await p.click('#hero-video-toggle');
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await p.mouse.click(5, h - 200).catch(() => {}); // anchor first input for LCP finalization
    const m = await p.evaluate(() => ({ lcp: Math.round(window.__lcp), el: window.__lcpEl, cls: +window.__cls.toFixed(4), inp: Math.round(window.__inp) }));
    res.push({ ...m, mediaKB: Math.round(mediaBytes / 1024), media: [...new Set(mediaReq)].join(' ') });
    await c.close();
  }
  const med = k => res.map(r => r[k]).sort((a, b) => a - b)[Math.floor(res.length / 2)];
  out.push({ label, scenario: name, lcpMs: med('lcp'), lcpEl: res[0].el, cls: med('cls'), inpMs: med('inp'), mediaKB_untilMeasured: med('mediaKB'), media: res[0].media, runs: res.length });
}
await b.close(); console.table(out);
