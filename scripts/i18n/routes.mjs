// English ↔ Spanish page pairs: the single source for the language switch, hreflang, canonicals, the sitemap and
// check:i18n. Slugs are in Spanish, without accents (decided by Sebastian on 21-dic). Once a Spanish URL is published,
// do not rename it: add a 301 in vercel.json instead.
//
// Pages that are not listed here have no Spanish version (legal pages stay in English only; /booking/manage/ is already
// bilingual and not indexed). Their language switch leads to the Spanish homepage.
export const ROUTES = [
  { en: '/', es: '/es/' },
  { en: '/services/', es: '/es/servicios/' },
  { en: '/services/credit-repair/', es: '/es/servicios/reparacion-de-credito/' },
  { en: '/services/update-personal-information-in-credit-bureaus/', es: '/es/servicios/actualizar-datos-personales-en-los-buros/' },
  { en: '/services/add-existing-credit-cards-to-credit-history/', es: '/es/servicios/tarjetas-de-credito-en-su-historial/' },
  { en: '/services/debts-negotiation/', es: '/es/servicios/negociacion-de-deudas/' },
  { en: '/services/negotiation-of-collection-accounts-in-court/', es: '/es/servicios/cuentas-en-cobro-judicial/' },
  { en: '/services/corporate-credit-counseling/', es: '/es/servicios/asesoria-de-credito-empresarial/' },
  { en: '/services/credit-monitoring-report/', es: '/es/servicios/monitoreo-y-reporte-de-credito/' },
  { en: '/services/fraud-alert-system/', es: '/es/servicios/alerta-de-fraude/' },
  { en: '/services/establishing-credit-for-foreign-investors/', es: '/es/servicios/credito-para-inversionistas-extranjeros/' },
  { en: '/how-it-works/', es: '/es/como-funciona/' },
  { en: '/about-us/', es: '/es/nosotros/' },
  { en: '/contact-us/', es: '/es/contacto/' },
  { en: '/reviews/', es: '/es/resenas/' },
];

export const LOCALES = ['en', 'es'];
const byEn = new Map(ROUTES.map((route) => [route.en, route]));
const byEs = new Map(ROUTES.map((route) => [route.es, route]));

// The locale a URL path belongs to.
export const localeOf = (path) => (path === '/es' || path.startsWith('/es/') ? 'es' : 'en');

// The same page in another locale, keeping any #hash. Paths without a pair fall back to that locale's homepage.
export const pathIn = (locale, path) => {
  const [base, hash = ''] = path.split('#');
  const route = byEn.get(base) || byEs.get(base);
  const target = route ? route[locale] : (locale === 'es' ? '/es/' : '/');
  return hash ? `${target}#${hash}` : target;
};

// The pair of a page, or null when it has none (used for hreflang: only real pairs are announced).
export const alternatesOf = (path) => byEn.get(path) || byEs.get(path) || null;
