// Builds the creative-review page for the service hero artwork:
//   docs/service-graphics-system/preview/index.html (+ hero.html, the real hero, shown in frames)
// Self-contained files (CSS, JS, photos and screenshots inlined). It lives in docs/, outside dist/,
// so it is never deployed with the site, and it carries noindex. Run after `npm run build`:
//   node scripts/build-artwork-preview.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { artworks, concepts, serviceHeroArtwork } from './service-artwork.mjs';

const root = new URL('../', import.meta.url);
const read = (path, enc = 'utf8') => readFileSync(new URL(path, root), enc);
const mime = { svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' };
const dataUri = (path) => `data:${mime[path.split('.').pop()]};base64,${read(path, null).toString('base64')}`;
// Every /assets/… reference (src, srcset, url()) becomes a data URI, so the file works anywhere.
const inlineAssets = (html) => html.replace(/\/assets\/([a-z0-9/_.-]+\.(?:svg|webp|jpg|png))(?:\?[^"')\s]*)?/g, (match, file) => (existsSync(new URL(`dist/assets/${file}`, root)) ? dataUri(`dist/assets/${file}`) : match));

const evidence = 'docs/service-graphics-system/evidence/';
const img = (file, alt, extra = '') => (existsSync(new URL(evidence + file, root)) ? `<img ${extra} alt="${alt}" src="${dataUri(evidence + file)}"/>` : `<p class="missing">Falta ${file}</p>`);

const page = read('dist/services/credit-repair/index.html');
const heroSection = page.slice(page.indexOf('<main id="main-content">') + 24, page.indexOf('</section>') + 10);
const fontLinks = [...page.matchAll(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]+>/g)].map((m) => m[0]).join('\n');
const siteCss = read('dist/assets/site.css');
const artCss = read('dist/assets/artwork.css');
const artJs = read('dist/assets/artwork.js');
const metrics = existsSync(new URL(`${evidence}metrics.json`, root)) ? JSON.parse(read(`${evidence}metrics.json`)) : null;

// A real hero (same markup as dist) in its own document, so its breakpoints follow the frame width.
const heroDoc = (bodyClass = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="robots" content="noindex, nofollow"/><title>Hero preview</title><meta name="viewport" content="width=device-width,initial-scale=1"/>${fontLinks}<style>${siteCss}</style><style>${artCss}</style></head><body class="${bodyClass} bg-porcelain-50 font-sans antialiased">${inlineAssets(heroSection)}<script>${artJs}</script></body></html>`;

const selected = inlineAssets(serviceHeroArtwork(artworks['credit-repair'], { id: 'review-a' }));
const conceptTile = (key) => inlineAssets(serviceHeroArtwork(concepts[key], { controls: false, id: `concept-${key}` })).replace('class="ic-art"', 'class="ic-art" data-state="static"');

const scores = [
  ['Calidad gráfica', 5, 3, 4], ['Claridad del mensaje', 5, 4, 4], ['Identidad visual', 5, 4, 4],
  ['Integración con el Hero', 5, 4, 3], ['Facilidad de animación', 4, 5, 4], ['Legibilidad', 4, 5, 3],
  ['Responsive', 5, 3, 4], ['Credibilidad (CROA/FTC)', 5, 5, 4], ['Rendimiento', 5, 5, 5],
];
const total = (i) => scores.reduce((sum, row) => sum + row[i], 0);

const metricRows = metrics ? metrics.rows.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('') : '<tr><td colspan="3">Sin medir todavía.</td></tr>';

const html = `<!DOCTYPE html>
<html lang="es"><head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="robots" content="noindex, nofollow"/>
<title>InterCredit — Service Graphics · Phase 01 · Credit Repair (revisión creativa)</title>
<meta name="claude:search" content="Página de revisión creativa de una ilustración animada por capas para el hero de un servicio de reparación de crédito. Se reproduce, pausa y reinicia la animación, se cambia el fondo y el ancho, y se comparan tres conceptos, capturas antes y después y medidas de rendimiento."/>
${fontLinks}
<style>${artCss}</style>
<style>
:root{--ink:#0B1720;--muted:#5F6E75;--line:rgba(16,37,49,.12);--teal:#1D766E;}
*{box-sizing:border-box}
body{margin:0;font-family:Manrope,system-ui,sans-serif;color:var(--ink);background:#F5F3EE;line-height:1.5}
header.top{position:sticky;top:0;z-index:50;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:14px 28px;background:#0B1720;color:#fff}
header.top h1{font-size:15px;margin:0;font-weight:800;letter-spacing:.01em}
.status{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px;border-radius:99px;background:linear-gradient(135deg,#20B4E5,#9EB342);color:#0B1720}
.note{font-size:12px;color:rgba(255,255,255,.7)}
main{max-width:1320px;margin:0 auto;padding:32px 24px 80px}
section.block{margin-top:44px}
h2{font-size:24px;margin:0 0 6px;letter-spacing:-.01em}
h3{font-size:15px;margin:0 0 8px}
p.lead{margin:0 0 18px;color:var(--muted);max-width:820px;font-size:14px}
.toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px}
.toolbar .group{display:flex;gap:4px;padding:4px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.toolbar button{font:inherit;font-size:12px;font-weight:700;border:0;border-radius:9px;padding:8px 12px;background:transparent;color:var(--ink);cursor:pointer;min-height:36px}
.toolbar button[aria-pressed="true"]{background:#0B1720;color:#fff}
.toolbar .label{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:0 6px}
.stage-wrap{border-radius:24px;padding:48px 24px;display:flex;justify-content:center;transition:background .3s;overflow:hidden;border:1px solid var(--line)}
.stage-wrap[data-bg="dark"]{background:radial-gradient(60% 70% at 70% 40%,rgba(32,180,229,.16),transparent 70%),#0B1720}
.stage-wrap[data-bg="light"]{background:#FBF9F4}
.stage-wrap[data-bg="photo"]{background:linear-gradient(90deg,rgba(11,23,32,.55),rgba(11,23,32,.2)),url("${dataUri('dist/assets/service-hero-credit-repair.jpg')}") center/cover}
.stage-wrap[data-bg="gradient"]{background:linear-gradient(135deg,#20B4E5 0%,#2D8F85 50%,#9EB342 100%)}
.stage-inner{width:640px;max-width:100%;transition:width .3s}
.stage-wrap[data-w="tablet"] .stage-inner{width:520px}
.stage-wrap[data-w="mobile"] .stage-inner{width:358px}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.tile{background:#0B1720;border-radius:20px;padding:28px 18px;min-width:0}
.tile h3{color:#fff;margin-bottom:16px}
.tile .pick{display:inline-block;margin-left:6px;font-size:10px;padding:3px 8px;border-radius:99px;background:#9EB342;color:#0B1720;vertical-align:middle}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:16px;overflow:hidden;border:1px solid var(--line);font-size:13px}
th,td{text-align:left;padding:10px 14px;border-bottom:1px solid var(--line)}
th{background:#EEF2F2;font-size:11px;letter-spacing:.06em;text-transform:uppercase}
td.n{text-align:center;font-weight:700}
.frames{display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap}
.frame{border-radius:18px;overflow:hidden;border:1px solid var(--line);background:#fff;box-shadow:0 20px 50px -30px rgba(0,0,0,.4)}
.frame .bar{font-size:11px;font-weight:700;color:var(--muted);padding:8px 12px;border-bottom:1px solid var(--line)}
.scaler{position:relative;overflow:hidden}
.scaler iframe{border:0;transform-origin:0 0;display:block;background:#0B1720}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ba figure{margin:0;background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.ba figcaption{font-size:12px;font-weight:800;padding:8px 12px;letter-spacing:.06em;text-transform:uppercase}
.ba img{display:block;width:100%;height:auto}
.ba.mob{grid-template-columns:repeat(4,1fr)}
.missing{color:#a33;font-size:12px}
.kv{font-size:13px;color:var(--muted)}
@media (max-width:900px){.grid3{grid-template-columns:1fr}.ba,.ba.mob{grid-template-columns:1fr 1fr}}
</style>
</head><body>
<header class="top"><h1>INTERCREDIT — ANIMATED FINANCIAL EXPERIENCES · Phase 01 · Credit Repair &amp; Consulting</h1><span class="status">Phase 01 — Ready for creative approval</span><span class="note">Página de revisión: no indexable, no se publica con el sitio.</span></header>
<main>

<section class="block" id="selected">
<h2>Composición seleccionada · Concept A — Credit Profile Review</h2>
<p class="lead">La misma pieza que lleva la página. Los controles son solo de revisión: en la página pública solo queda el botón discreto de pausa (WCAG 2.2.2). «Estático» y «Reduced motion» muestran la composición final sin movimiento.</p>
<div class="toolbar">
<div class="group" role="group" aria-label="Reproducción"><span class="label">Animación</span><button type="button" data-act="restart">Reiniciar</button><button type="button" data-act="pause">Pausa / Play</button><button type="button" data-act="static">Estático</button><button type="button" data-act="reduced">Reduced motion</button></div>
<div class="group" role="group" aria-label="Fondo"><span class="label">Fondo</span><button type="button" data-bg="dark" aria-pressed="true">Oscuro (hero)</button><button type="button" data-bg="light">Claro</button><button type="button" data-bg="photo">Fotográfico</button><button type="button" data-bg="gradient">Degradado</button></div>
<div class="group" role="group" aria-label="Ancho"><span class="label">Ancho</span><button type="button" data-w="desktop" aria-pressed="true">Desktop 640</button><button type="button" data-w="tablet">Tablet 520</button><button type="button" data-w="mobile">Móvil 358</button></div>
</div>
<div class="stage-wrap" data-bg="dark" data-w="desktop" id="stage"><div class="stage-inner">${selected}</div></div>
<p class="kv" id="clock">t = 0,0 s</p>
</section>

<section class="block" id="hero">
<h2>Integración real en el Hero</h2>
<p class="lead">El hero de <code>dist/services/credit-repair/</code> tal cual (mismo HTML y CSS), en marcos de 1440 px y 390 px. El botón «Reiniciar» vuelve a reproducir ambos.</p>
<div class="toolbar"><div class="group"><button type="button" data-act="replay-frames">Reiniciar marcos</button></div></div>
<div class="frames">
<div class="frame"><div class="bar">Desktop · 1440 px (al 62 %)</div><div class="scaler" style="width:${Math.round(1440 * 0.62)}px;height:${Math.round(780 * 0.62)}px"><iframe title="Hero desktop" width="1440" height="780" style="transform:scale(.62)" src="hero.html"></iframe></div></div>
<div class="frame"><div class="bar">Móvil · 390 px (al 70 %)</div><div class="scaler" style="width:${Math.round(390 * 0.7)}px;height:${Math.round(1240 * 0.7)}px"><iframe title="Hero móvil" width="390" height="1240" style="transform:scale(.7)" src="hero.html"></iframe></div></div>
</div>
</section>

<section class="block" id="concepts">
<h2>Tres propuestas estáticas</h2>
<p class="lead">Mismo sistema de componentes, tres historias. Arriba, composición ancha; las tres tienen versión compacta para móvil (cámbiala con el ancho del navegador).</p>
<div class="grid3">
<div class="tile"><h3>A · Credit Profile Review <span class="pick">Elegida</span></h3>${conceptTile('A')}</div>
<div class="tile"><h3>B · Personalized Credit Strategy</h3>${conceptTile('B')}</div>
<div class="tile"><h3>C · Credit Report Intelligence</h3>${conceptTile('C')}</div>
</div>
<h3 style="margin-top:22px">Comparación (1–5)</h3>
<table><thead><tr><th>Criterio</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>
${scores.map((row) => `<tr><td>${row[0]}</td><td class="n">${row[1]}</td><td class="n">${row[2]}</td><td class="n">${row[3]}</td></tr>`).join('')}
<tr><td><strong>Total</strong></td><td class="n">${total(1)}</td><td class="n">${total(2)}</td><td class="n">${total(3)}</td></tr>
</tbody></table>
</section>

<section class="block" id="before-after">
<h2>Before / After</h2>
<p class="lead">Capturas sobre <code>dist</code> servido en local (Chromium). «After» en su estado final.</p>
<div class="ba"><figure><figcaption>Before · 1440</figcaption>${img('before/before-1440.jpg', 'Hero antes, 1440 px')}</figure><figure><figcaption>After · 1440</figcaption>${img('after/after-1440.jpg', 'Hero después, 1440 px')}</figure></div>
<div class="ba mob" style="margin-top:16px"><figure><figcaption>Before · 390</figcaption>${img('before/before-390.jpg', 'Hero antes, 390 px')}</figure><figure><figcaption>After · 390</figcaption>${img('after/after-390.jpg', 'Hero después, 390 px')}</figure><figure><figcaption>Before · 768</figcaption>${img('before/before-768.jpg', 'Hero antes, 768 px')}</figure><figure><figcaption>After · 768</figcaption>${img('after/after-768.jpg', 'Hero después, 768 px')}</figure></div>
</section>

<section class="block" id="performance">
<h2>Rendimiento</h2>
<p class="lead">${metrics ? metrics.note : ''}</p>
<table><thead><tr><th>Medida</th><th>Before</th><th>After</th></tr></thead><tbody>${metricRows}</tbody></table>
</section>

<section class="block" id="licenses">
<h2>Licencias</h2>
<p class="lead">Fotografía: <code>banco/con-personas/reunion-tres-personas-oficina.jpg</code> del banco del proyecto, origen Unsplash (licencia de Unsplash: uso comercial gratuito, sin atribución obligatoria). Recortada y sin fondo; no se presenta como clienta, equipo ni testimonio. Iconos, paneles y formas: originales de este sistema. Tipografía: Manrope (OFL).</p>
</section>
</main>
<script>${artJs}</script>
<script>
(() => {
  const stage = document.getElementById('stage');
  const art = stage.querySelector('.ic-art');
  const toggle = art.querySelector('[data-art-toggle]');
  let started = performance.now();
  const restart = () => { art.removeAttribute('data-state'); toggle.hidden = false; art.dispatchEvent(new Event('artwork:restart')); started = performance.now(); };
  document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
    const act = b.dataset.act;
    if (act === 'restart') restart();
    if (act === 'pause') toggle.click();
    if (act === 'static') { art.setAttribute('data-state', 'static'); }
    if (act === 'reduced') { art.setAttribute('data-state', 'static'); toggle.hidden = true; }
    if (act === 'replay-frames') document.querySelectorAll('iframe').forEach((f) => f.contentDocument?.querySelectorAll('.ic-art').forEach((a) => a.dispatchEvent(new Event('artwork:restart'))));
  }));
  const pick = (attr) => document.querySelectorAll('[data-' + attr + ']').forEach((b) => { if (b === stage) return; b.addEventListener('click', () => {
    stage.setAttribute('data-' + attr, b.dataset[attr]);
    b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }); });
  pick('bg'); pick('w');
  const clock = document.getElementById('clock');
  const tick = () => { const t = (performance.now() - started) / 1000; clock.textContent = art.dataset.state === 'static' ? 'Estado final (estático)' : (t < 8.2 ? 't = ' + t.toFixed(1).replace('.', ',') + ' s' : 'Secuencia terminada · ambiente activo'); requestAnimationFrame(tick); };
  tick();
})();
</script>
</body></html>
`;

writeFileSync(new URL('docs/service-graphics-system/preview/index.html', root), html);
writeFileSync(new URL('docs/service-graphics-system/preview/hero.html', root), heroDoc());
console.log(`Preview: docs/service-graphics-system/preview/index.html (${Math.round(html.length / 1024)} KB)`);
