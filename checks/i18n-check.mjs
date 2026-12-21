// check:i18n — the Spanish pages (dist/es/) against their English pairs. Run after a build with SITE_ES=1:
//   SITE_ES=1 npm run build && node checks/i18n-check.mjs        (--list prints every English leftover)
// Fails on: a Spanish page without lang="es"; a canonical that is not the page itself; hreflang that is not
// reciprocal or misses x-default; an internal link from /es/ to an English page that has a Spanish pair; English
// words left in visible text or in alt / aria-label / title / meta descriptions.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTES, alternatesOf } from '../scripts/i18n/routes.mjs';

const DIST = new URL('../dist/', import.meta.url).pathname;
const ORIGIN = 'https://www.intercreditsolution.com';
const LIST = process.argv.includes('--list');
const fileOf = (url) => join(DIST, url === '/' ? 'index.html' : `${url.slice(1)}index.html`);
const walk = (dir) => readdirSync(dir).flatMap((name) => { const p = join(dir, name); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });

// Words that only appear in English copy. Proper names (InterCredit Solution, Despierta América, Equifax…) and the
// English-only legal page names are fine.
// Word edges that know accented letters (a plain \b would find «not» inside «notó»).
const ENGLISH = /(?<![\p{L}])(the|and|your|you|with|for|from|this|that|our|what|how|book|call|view|learn|step|service|services|credit report|review|chapter|stage|home|about|contact|reviews|opens|new tab|settings|before|after|not|are|is|of|to|in|on|at|by|or)(?![\p{L}])/iu;
// Text that only Spanish copy has (accents, ñ, ¿ ¡).
const SPANISH_MARK = /[áéíóúñÁÉÍÓÚÑ¿¡]/;
const ALLOWED = [/InterCredit Solution/g, /Despierta América/g, /Senavia Corp\.?/g, /AnnualCreditReport\.com/g, /RobodeIdentidad\.gov/g, /\(en inglés\)/g, /Google/g, /WhatsApp/g, /Univision/g, /TransUnion|Experian|Equifax/g, /LLC/g, /SW 134th Ave, Suite 203, Miami, FL( 33186)?/g, /Team login/g, /Miami, FL/g, /intercreditsolutions@gmail\.com/g,
  // People's names (team, client stories) and the language switch's own label.
  /Jessica Sotolongo|Ashley Sotolongo|Angie Sotolongo|Gabriel Murga|Roxana Murga|Laura Delgado|Nataly|Jerry L|Sebastian N\./g, /^English$/g,
  ...JSON.parse(readFileSync(new URL('../src/data/reviews.json', import.meta.url), 'utf8')).reviews.map((review) => new RegExp(review.author.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'))];

const visibleText = (html) => {
  // Skipped: icon ligatures, and text marked as another language or not to translate (English option of the language
  // switch, Google reviews kept as written, people's names).
  const body = html.replace(/<span[^>]*material-symbols-outlined[^>]*>[a-z_]+<\/span>/g, ' ').replace(/<(\w+)[^>]*\s(?:lang="en"|translate="no")[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<noscript[\s\S]*?<\/noscript>/g, ' ');
  // Text in an element marked lang="en" (none expected) or lang="es" is skipped / kept by its own mark.
  const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1]);
  const attrs = [...body.matchAll(/\s(?:alt|aria-label|title|placeholder|data-title)="([^"]+)"/g)].map((m) => m[1]);
  const metas = [...html.matchAll(/<meta content="([^"]+)" (?:name="description"|property="og:(?:title|description|image:alt)")/g)].map((m) => m[1]);
  const title = [...html.matchAll(/<title>([^<]+)<\/title>/g)].map((m) => m[1]);
  return [...texts, ...attrs, ...metas, ...title].map((t) => t.replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim()).filter((t) => t && /[A-Za-z]{3}/.test(t));
};

const problems = []; const leftovers = new Map();
const pages = existsSync(join(DIST, 'es')) ? walk(join(DIST, 'es')) : [];
if (!pages.length) problems.push('No Spanish pages in dist/es/ (build with SITE_ES=1).');
for (const file of pages) {
  const url = `/${file.slice(DIST.length).replace(/index\.html$/, '')}`;
  const html = readFileSync(file, 'utf8');
  const pair = alternatesOf(url);
  if (!/<html[^>]* lang="es"/.test(html)) problems.push(`${url}: <html> is not lang="es"`);
  if (!html.includes(`<link href="${ORIGIN}${url}" rel="canonical"/>`)) problems.push(`${url}: canonical is not the page itself`);
  if (!pair) { problems.push(`${url}: not in scripts/i18n/routes.mjs`); continue; }
  for (const [lang, href] of [['en', pair.en], ['es', pair.es], ['x-default', pair.en]]) {
    if (!html.includes(`<link href="${ORIGIN}${href}" hreflang="${lang}" rel="alternate"/>`)) problems.push(`${url}: missing hreflang ${lang}`);
  }
  const en = fileOf(pair.en);
  if (!existsSync(en) || !readFileSync(en, 'utf8').includes(`<link href="${ORIGIN}${pair.es}" hreflang="es" rel="alternate"/>`)) problems.push(`${pair.en}: does not point back to ${url}`);
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)[^"]*"(?! hreflang="en")/g)) {
    const target = alternatesOf(href);
    if (target && target.en === href && href !== target.es && existsSync(fileOf(target.es))) problems.push(`${url}: links to the English ${href}`);
  }
  // English left behind: a sentence with common English words, or any text copied unchanged from the English pair
  // (catches short labels such as «Decline» or a service name) unless it is already Spanish or only proper names.
  const english = existsSync(en) ? new Set(visibleText(readFileSync(en, 'utf8'))) : new Set();
  for (const text of visibleText(html)) {
    const cleaned = ALLOWED.reduce((t, re) => t.replace(re, ' '), text);
    const copied = english.has(text) && /[A-Za-z]{3}/.test(cleaned) && !SPANISH_MARK.test(text);
    if (ENGLISH.test(cleaned) || copied) leftovers.set(text, (leftovers.get(text) || new Set()).add(url));
  }
}
if (leftovers.size) problems.push(`${leftovers.size} English text(s) left in Spanish pages${LIST ? ':' : ' (run with --list)'}`);
if (LIST) for (const [text, urls] of [...leftovers].sort((a, b) => b[1].size - a[1].size)) console.log(`${urls.size}\t${text}`);
console.log(problems.length ? `check:i18n FAILED (${pages.length} Spanish pages)\n- ${problems.join('\n- ')}` : `check:i18n OK: ${pages.length} Spanish pages of ${ROUTES.length} routes`);
process.exit(problems.length ? 1 : 0);
