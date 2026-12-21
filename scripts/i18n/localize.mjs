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

// A phrase is replaced where it stands as a whole text node or attribute value, or as the text right inside a tag
// (`>Phrase<`), so a short word like «Home» never changes inside a longer sentence or a URL.
const replacePhrases = (html) => {
  let out = html;
  for (const [en, es] of pairs) {
    const enHtml = en.replace(/&(?!amp;|nbsp;|#)/g, '&amp;');
    const esHtml = es.replace(/&(?!amp;|nbsp;|#)/g, '&amp;');
    out = out.split(`>${enHtml}<`).join(`>${esHtml}<`);
    out = out.split(`="${escAttr(en)}"`).join(`="${escAttr(es)}"`);
    out = out.split(`"name":"${en}"`).join(`"name":"${es}"`);
  }
  return out;
};

// Internal links: every path with a Spanish pair, with or without a hash, in href and in JSON-LD URLs.
const relink = (html) => html
  .replace(/href="(\/[^"#?]*)(#[^"]*)?"/g, (match, path, hash = '') => (alternatesOf(path) ? `href="${pathIn('es', path)}${hash}"` : match))
  // JSON-LD: page URLs and the page's own @id (#service…); the site-wide /#organization stays one entity.
  .replace(new RegExp(`"${ORIGIN.replace(/[.]/g, '\\.')}(/[^"#]*)(#[^"]*)?"`, 'g'), (match, path, hash = '') => (alternatesOf(path) && !(path === '/' && hash) ? `"${ORIGIN}${pathIn('es', path)}${hash}"` : match));

export const toSpanish = (html) => relink(replacePhrases(html))
  .replace('<html class="scroll-smooth" lang="en">', '<html class="scroll-smooth" lang="es">');
