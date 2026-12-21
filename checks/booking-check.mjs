// Booking block: the site books through its own engine, not OnceHub (spec §7.5), in the widget's two-column
// layout (calendar spec §1.4, §9.2). Fails with the reason when OnceHub is still referenced, when a page that books
// in place has no widget container (or more than one), when the container lacks the phone fallback that shows
// without JavaScript, when #book-consultation is not the card that holds the widget, when the page still carries
// length or language radios (they live in the widget now), when the CROA disclaimer is missing, when the Terms lose
// the #sms anchor the SMS checkbox links to, when site.css has more than one scroll-padding-top, or when site.js
// lacks the loader or the split mount.
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import vm from 'node:vm';

const PHONE_HREF = 'tel:+17862205838';
const WIDGET_URL = 'booking.intercreditsolution.com/widget/v1/booking-widget.js';
const TEXT_FILES = new Set(['.html', '.js', '.mjs', '.css', '.json', '.md', '.txt', '.xml', '.svg', '.vtt']);

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});

// Each element that carries data-booking-widget, with everything inside it (nested <div>s counted).
const widgetContainers = (html) => [...html.matchAll(/<div\b[^>]*\bdata-booking-widget\b[^>]*>/g)].map((open) => {
  const tag = /<\/?div\b[^>]*>/g;
  tag.lastIndex = open.index + open[0].length;
  let depth = 1;
  let match;
  while (depth && (match = tag.exec(html))) depth += match[0][1] === '/' ? -1 : 1;
  return html.slice(open.index, match ? tag.lastIndex : html.length);
});

// The element that carries id="book-consultation", with everything inside it (same walk as widgetContainers).
const anchorTarget = (html) => {
  const open = html.match(/<(\w+)\b[^>]*\bid="book-consultation"[^>]*>/);
  if (!open) return '';
  const tag = new RegExp(`</?${open[1]}\\b[^>]*>`, 'g');
  tag.lastIndex = open.index + open[0].length;
  let depth = 1;
  let match;
  while (depth && (match = tag.exec(html))) depth += match[0][1] === '/' ? -1 : 1;
  return html.slice(open.index, match ? tag.lastIndex : html.length);
};
// CROA: no promise of results next to the booking form (calendar spec §1.4).
// English pages and their Spanish pairs (/es/, scripts/i18n/phrases-es.mjs) carry the same disclaimer.
const DISCLAIMER = /depend on your individual situation|dependen de su situación particular/;

const failures = [];
const files = [...walk('dist'), ...walk('scripts')].filter((file) => TEXT_FILES.has(extname(file)));
// While the native engine is finished the site books through OnceHub (Sebastian, 20-dic): BOOKING_PROVIDER in
// build-pages.mjs. Then every booking card must hold exactly one OnceHub scheduler with the link and the phone.
const PROVIDER = readFileSync('scripts/build-pages.mjs', 'utf8').match(/const BOOKING_PROVIDER = '(\w+)'/)?.[1] ?? 'native';
const ONCEHUB = PROVIDER === 'oncehub';
if (ONCEHUB) {
  for (const file of files.filter((path) => path.startsWith('dist') && path.endsWith('.html'))) {
    const html = readFileSync(file, 'utf8');
    if (!html.includes('id="book-consultation"')) continue;
    const card = anchorTarget(html);
    const schedulers = (card.match(/id="SOIDIV_InterCreditSolution"/g) ?? []).length;
    if (schedulers !== 1 || (html.match(/id="SOIDIV_InterCreditSolution"/g) ?? []).length !== 1) failures.push(`${file}: want one OnceHub scheduler inside the #book-consultation card`);
    if (!card.includes(`href="${PHONE_HREF}"`) || !card.includes('https://go.oncehub.com/InterCreditSolution')) failures.push(`${file}: the OnceHub card needs the booking-page link and the phone`);
    if (!DISCLAIMER.test(html)) failures.push(`${file}: no «…depend on your individual situation» disclaimer near the booking card (CROA)`);
  }
}
for (const file of ONCEHUB ? [] : files) {
  if (/oncehub/i.test(readFileSync(file, 'utf8'))) failures.push(`oncehub found in ${file}`);
}

for (const file of files.filter((path) => !ONCEHUB && path.startsWith('dist') && path.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const containers = widgetContainers(html);
  if (html.includes('id="book-consultation"') && !containers.length) failures.push(`${file}: id="book-consultation" without data-booking-widget`);
  if (containers.length > 1) failures.push(`${file}: ${containers.length} data-booking-widget containers (one widget per page)`);
  containers.forEach((container) => {
    if (!container.includes(`href="${PHONE_HREF}"`)) failures.push(`${file}: data-booking-widget without the ${PHONE_HREF} fallback`);
  });
  if (!containers.length) continue;
  const card = anchorTarget(html);
  if (!card.startsWith('<div') || !card.includes('data-booking-widget')) failures.push(`${file}: id="book-consultation" must be on the card that holds data-booking-widget (spec §1.4)`);
  if (/\boverflow-hidden\b|\bscroll-m[tby]?-/.test(card.slice(0, card.indexOf('>') + 1))) failures.push(`${file}: the booking card must clip (overflow: clip, not hidden) and carry no scroll-margin (spec §1.4)`);
  if (/name="booking-(length|lang)"/.test(html)) failures.push(`${file}: booking-length / booking-lang radios still on the page (length and language live in the widget)`);
  if (!DISCLAIMER.test(html)) failures.push(`${file}: no «…depend on your individual situation» disclaimer near the booking card (CROA)`);
}

// The SMS checkbox links its [Terms] to /terms-and-conditions/#sms (§20, SMS text messaging).
const terms = readFileSync('dist/terms-and-conditions/index.html', 'utf8');
if (!/<h2\b[^>]*\bid="sms"[^>]*>\s*20\. SMS TEXT MESSAGING\s*<\/h2>/.test(terms)) failures.push('dist/terms-and-conditions/index.html: the §20 heading has no id="sms"');

// One anchor offset for the whole document: header height + 12 (spec §1.4).
const siteCss = readFileSync('src/site.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const paddings = siteCss.match(/scroll-padding-top\s*:/g) ?? [];
if (paddings.length !== 1 || !/scroll-padding-top\s*:\s*calc\(var\(--ic-header-h\)\s*\+\s*12px\)/.test(siteCss)) failures.push(`src/site.css: want one scroll-padding-top: calc(var(--ic-header-h) + 12px), found ${paddings.length}`);

// The portal entry: one /admin redirect in vercel.json, and a «Team login» link to /admin/ on every page.
// trailingSlash: true adds the slash before redirects run, so the source must end with `/` or it never matches.
const PORTAL = 'https://booking.intercreditsolution.com/admin';
const redirects = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects ?? [];
const adminRedirect = redirects.find((entry) => entry.source.startsWith('/admin/') && entry.source.endsWith('/'));
if (!adminRedirect) failures.push('vercel.json has no /admin redirect whose source starts with /admin/ and ends with / (trailingSlash: true)');
else if (adminRedirect.destination !== PORTAL || adminRedirect.permanent !== false) failures.push(`vercel.json redirect ${adminRedirect.source} must go to ${PORTAL} with permanent: false`);
for (const entry of redirects.filter((r) => r.source.startsWith('/admin') && r !== adminRedirect)) failures.push(`vercel.json redirect ${entry.source} can never match under trailingSlash: true`);
for (const file of files.filter((path) => path.startsWith('dist') && path.endsWith('.html'))) {
  const page = readFileSync(file, 'utf8');
  const footer = page.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
  const portalLink = /<a\b[^>]*href="\/admin\/"[^>]*>\s*(?:Team login|Acceso del equipo)\s*<\/a>/;
  if (!portalLink.test(footer)) failures.push(`${file}: no «Team login» link to /admin/ inside the footer`);
  if (portalLink.test(page.replace(footer, ''))) failures.push(`${file}: «Team login» also appears outside the footer (mobile menu must not carry it)`);
}

const siteJs = readFileSync('dist/assets/site.js', 'utf8');
try {
  new vm.Script(siteJs, { filename: 'dist/assets/site.js' });
} catch (error) {
  failures.push(`dist/assets/site.js does not parse: ${error.message}`);
}
if (ONCEHUB && !siteJs.includes('cdn.oncehub.com/mergedjs/so.js')) failures.push('dist/assets/site.js does not load the OnceHub script');
if (!siteJs.includes('BOOKING_LIVE')) failures.push('dist/assets/site.js has no BOOKING_LIVE switch');
if (!siteJs.includes(WIDGET_URL)) failures.push(`dist/assets/site.js does not load ${WIDGET_URL}`);
if (!/layout: 'split'/.test(siteJs) || !/mode: 'inline'/.test(siteJs)) failures.push("dist/assets/site.js does not mount with mode: 'inline' and layout: 'split'");
// The split widget's docked bar is .bws-dock: watching another class would keep body.bw-dock-on off and UserWay under it.
if (/\.bw-dock(?![-\w])/.test(siteJs) || !siteJs.includes(".bws-dock:not([hidden])")) failures.push('dist/assets/site.js must watch .bws-dock (the split widget\'s docked bar) for body.bw-dock-on');
// Previews run the widget in demo: without demoEventType it shows a neutral sample form (no checkboxes).
if (!/demoEventType:/.test(siteJs) || !/termsRequired: true/.test(siteJs)) failures.push('dist/assets/site.js does not pass demoEventType with the 2 checkboxes to the demo');
if (!/demoEventTypes:/.test(siteJs)) failures.push('dist/assets/site.js does not pass demoEventTypes (15/30/60 names and minutes) to the demo');
if (/replaceWith|booking-length|booking-lang/.test(siteJs)) failures.push('dist/assets/site.js still remounts the widget on a length or language change (the widget keeps what was typed)');

if (failures.length) {
  console.error(`FAIL: booking block\n${failures.map((failure) => `  - ${failure}`).join('\n')}`);
  process.exit(1);
}
console.log(ONCEHUB ? 'PASS (OnceHub provisional): one OnceHub scheduler with link, phone and CROA disclaimer per booking card; native widget code kept behind BOOKING_LIVE.' : 'PASS: no OnceHub; every booking page has one widget container with the phone fallback inside the #book-consultation card, no length/language radios and the CROA disclaimer; Terms §20 has id="sms"; one scroll-padding-top; site.js mounts the split widget behind BOOKING_LIVE without remounting; /admin redirects to the portal and every page links it.');
