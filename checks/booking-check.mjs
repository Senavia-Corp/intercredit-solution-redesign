// Booking block: the site books through its own engine, not OnceHub (spec §7.5).
// Fails with the reason when OnceHub is still referenced, when a page that books in place has no widget
// container (or more than one), when the container lacks the phone fallback that shows without JavaScript,
// when the length and language choices are missing, or when site.js lacks the loader.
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

// The radios of one group: their values in order and the one checked in the markup.
const radios = (html, name) => {
  const inputs = [...html.matchAll(/<input\b[^>]*>/g)].map(([tag]) => tag).filter((tag) => tag.includes(`name="${name}"`));
  return {
    values: inputs.map((tag) => tag.match(/\bvalue="([^"]*)"/)?.[1]).join(','),
    checked: inputs.filter((tag) => /\schecked\b/.test(tag)).map((tag) => tag.match(/\bvalue="([^"]*)"/)?.[1]).join(','),
  };
};

const failures = [];
const files = [...walk('dist'), ...walk('scripts')].filter((file) => TEXT_FILES.has(extname(file)));
for (const file of files) {
  if (/oncehub/i.test(readFileSync(file, 'utf8'))) failures.push(`oncehub found in ${file}`);
}

for (const file of files.filter((path) => path.startsWith('dist') && path.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const containers = widgetContainers(html);
  if (html.includes('id="book-consultation"') && !containers.length) failures.push(`${file}: id="book-consultation" without data-booking-widget`);
  if (containers.length > 1) failures.push(`${file}: ${containers.length} data-booking-widget containers (one widget per page)`);
  containers.forEach((container) => {
    if (!container.includes(`href="${PHONE_HREF}"`)) failures.push(`${file}: data-booking-widget without the ${PHONE_HREF} fallback`);
  });
  if (!containers.length) continue;
  const length = radios(html, 'booking-length');
  const lang = radios(html, 'booking-lang');
  if (length.values !== '15,30,60' || length.checked !== '30') failures.push(`${file}: booking-length radios are "${length.values}" with "${length.checked}" checked (want 15,30,60 with 30)`);
  if (lang.values !== 'en,es' || lang.checked !== 'en') failures.push(`${file}: booking-lang radios are "${lang.values}" with "${lang.checked}" checked (want en,es with en)`);
}

// The portal entry: one /admin redirect in vercel.json, and a «Client portal» link to /admin/ on every page.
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
  const portalLink = /<a\b[^>]*href="\/admin\/"[^>]*>\s*Client portal\s*<\/a>/;
  if (!portalLink.test(footer)) failures.push(`${file}: no «Client portal» link to /admin/ inside the footer`);
  if (portalLink.test(page.replace(footer, ''))) failures.push(`${file}: «Client portal» also appears outside the footer (mobile menu must not carry it)`);
}

const siteJs = readFileSync('dist/assets/site.js', 'utf8');
try {
  new vm.Script(siteJs, { filename: 'dist/assets/site.js' });
} catch (error) {
  failures.push(`dist/assets/site.js does not parse: ${error.message}`);
}
if (!siteJs.includes('BOOKING_LIVE')) failures.push('dist/assets/site.js has no BOOKING_LIVE switch');
if (!siteJs.includes(WIDGET_URL)) failures.push(`dist/assets/site.js does not load ${WIDGET_URL}`);

if (failures.length) {
  console.error(`FAIL: booking block\n${failures.map((failure) => `  - ${failure}`).join('\n')}`);
  process.exit(1);
}
console.log('PASS: no OnceHub; every booking page has one widget container with the phone fallback and the 15/30/60 · EN/ES choices; site.js loads the engine widget behind BOOKING_LIVE; /admin redirects to the portal and every page links it.');
