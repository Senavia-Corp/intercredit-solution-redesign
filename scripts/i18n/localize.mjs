// Turns a page rendered with the shared English building blocks (header, footer, hero, booking card, widgets,
// section chrome) into its Spanish page: the page's own content is already Spanish (content/es/); this pass
// translates the shared interface by exact phrases (PHRASES_ES, longest first), points internal links at their
// Spanish pairs (routes.mjs) and sets the document language. Anything it misses is caught by checks/i18n-check.mjs,
// which fails on English left in a Spanish page. Edit phrases in phrases-es.mjs, never in the output.
import { pathIn, alternatesOf } from './routes.mjs';
import { PHRASES_ES } from './phrases-es.mjs';

const ORIGIN = 'https://www.intercreditsolution.com';
const pairs = Object.entries(PHRASES_ES).sort((a, b) => b[0].length - a[0].length);
const escAttr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// A phrase is replaced where it stands as a whole text node (spaces and line breaks around it are kept, so keys are
// written trimmed or not), as a whole attribute value, or as a JSON-LD name, so a short word like «Home» never
// changes inside a longer sentence or a URL.
const escRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const replacePhrases = (html, extra = {}) => {
  let out = html;
  const list = [...Object.entries(extra), ...pairs].sort((x, y) => y[0].length - x[0].length);
  for (const [en, es] of list) {
    const key = en.trim() || en;
    const value = en.trim() ? es.trim() : es;
    const enHtml = key.replace(/&(?!amp;|nbsp;|#)/g, '&amp;');
    const esHtml = value.replace(/&(?!amp;|nbsp;|#)/g, '&amp;').replace(/\$/g, '$$$$');
    out = out.replace(new RegExp(`>(\\s*)${escRe(enHtml)}(\\s*)<`, 'g'), `>$1${esHtml}$2<`);
    out = out.split(`="${escAttr(en)}"`).join(`="${escAttr(es)}"`);
    for (const field of ['name', 'text', 'description']) out = out.split(`"${field}":${JSON.stringify(en)}`).join(`"${field}":${JSON.stringify(es)}`);
  }
  return out;
};

// Internal links: every path with a Spanish pair, with or without a hash, in href and in JSON-LD URLs.
const relink = (html) => html
  // The language switch's English option keeps its English URL (hreflang="en").
  .replace(/href="(\/[^"#?]*)(#[^"]*)?"(?! hreflang="en")/g, (match, path, hash = '') => (alternatesOf(path) ? `href="${pathIn('es', path)}${hash}"` : match))
  // JSON-LD: page URLs and the page's own @id (#service…); the site-wide /#organization stays one entity.
  .replace(new RegExp(`"${ORIGIN.replace(/[.]/g, '\\.')}(/[^"#]*)(#[^"]*)?"`, 'g'), (match, path, hash = '') => (alternatesOf(path) && !(path === '/' && hash) ? `"${ORIGIN}${pathIn('es', path)}${hash}"` : match));

// `extra`: phrases of one page (its own hand-authored copy), applied together with the shared ones.
export const toSpanish = (html, extra = {}) => relink(replacePhrases(html, extra))
  .replace('<html class="scroll-smooth" lang="en">', '<html class="scroll-smooth" lang="es">').replaceAll('"inLanguage":"en"', '"inLanguage":"es"');
