/**
 * Analytics for www.intercreditsolution.com (GA4 through Google Tag Manager GTM-MPLLV5F6).
 * Spec: docs/analytics-search-console/04-DATA-LAYER-SPECIFICATION.md.
 *
 * Website → dataLayer → GTM → GA4. This file is the only place the site writes events. The inline head snippet
 * (build-pages.mjs, ANALYTICS_HEAD) has already set Consent Mode defaults, the page context and window.icAnalytics.
 *
 * Privacy rules (financial services, spec §15):
 * - Every event goes through trackEvent(), which drops any event or parameter that is not in ALLOWED and any value
 *   that is not a short snake_case token or a site path. Nothing typed by a visitor, no link text, no query string.
 * - GTM loads only after the visitor accepts analytics (opt-in), only on www.intercreditsolution.com (or a preview
 *   with ?ic_analytics=preview), and never on /booking/manage/ (that page keeps a bearer token; it loads no
 *   third-party script at all and does not include this file).
 * - The booking widget pushes its own events (booking_started, booking_completed…) with an allowlist of its own;
 *   GTM forwards only the safe ones and never its event_id (see 07-BOOKING-TRACKING-FUNNEL.md).
 */
(() => {
  const ia = window.icAnalytics;
  if (!ia) return;
  const dataLayer = (window.dataLayer = window.dataLayer || []);

  // event → parameters it may carry (page_type and language travel in the page context, not per event).
  const ALLOWED = {
    booking_cta_click: ['cta_location'],
    phone_click: ['cta_location'],
    whatsapp_click: ['cta_location'],
    email_click: ['cta_location'],
    contact_cta_click: ['cta_location'],
    navigation_click: ['navigation_location', 'link_path'],
    menu_open: ['menu_name'],
    faq_expand: ['faq_id'],
    review_link_click: ['cta_location'],
    media_video_start: ['video_type'],
    consent_update: ['analytics_consent'],
    accessibility_change: ['a11y_feature'],
  };
  const TOKEN = /^[a-z0-9_]{1,40}$/;
  const PATH = /^\/[a-z0-9\-/]{0,80}$/;

  /** Pushes one event to the dataLayer if it and its parameters are allowed. Returns what was pushed, or null. */
  const trackEvent = (event, params = {}) => {
    const keys = ALLOWED[event];
    if (!keys) return null;
    const payload = { event };
    for (const key of keys) {
      const value = params[key];
      if (value === undefined || value === null) continue;
      const text = String(value);
      if (key === 'link_path' ? PATH.test(text) : TOKEN.test(text)) payload[key] = text;
    }
    dataLayer.push(payload);
    return payload;
  };
  ia.trackEvent = trackEvent;

  // ---------- Consent (opt-in for analytics; advertising is always denied) ----------
  const KEY = 'ic_consent_v1';
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const write = (value) => { try { localStorage.setItem(KEY, value); } catch { /* private mode: ask again next visit */ } };
  const gtag = function () { dataLayer.push(arguments); };

  const setConsent = (granted) => {
    write(granted ? 'granted' : 'denied');
    gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
    trackEvent('consent_update', { analytics_consent: granted ? 'granted' : 'denied' });
    if (granted) ia.load();
    else if (ia.loaded) {
      // Withdrawal: GA4 stops writing cookies with analytics_storage denied; remove the ones it already set.
      document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n === '_ga' || n.startsWith('_ga_'))
        .forEach((name) => {
          for (const domain of ['', '; domain=.intercreditsolution.com', `; domain=${location.hostname}`]) {
            document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
          }
        });
    }
  };

  const banner = document.querySelector('[data-consent-banner]');
  const showBanner = () => {
    if (!banner) return;
    banner.hidden = false;
    banner.querySelector('[data-consent-accept]')?.focus({ preventScroll: true });
  };
  if (banner) {
    banner.querySelector('[data-consent-accept]')?.addEventListener('click', () => { banner.hidden = true; setConsent(true); });
    banner.querySelector('[data-consent-decline]')?.addEventListener('click', () => { banner.hidden = true; setConsent(false); });
    if (!read() && ia.enabled) banner.hidden = false;
  }
  document.querySelectorAll('[data-consent-open]').forEach((button) => button.addEventListener('click', showBanner));

  // ---------- Where on the page a click happened (a fixed vocabulary, never page text) ----------
  const locationOf = (el) => {
    if (el.closest('[data-site-bar]')) return 'mobile_bar';
    if (el.closest('[data-contact-widget]')) return 'contact_widget';
    if (el.closest('#mobile-navigation')) return 'mobile_menu';
    if (el.closest('#solutions-dropdown')) return 'services_menu';
    if (el.closest('.utility-bar')) return 'utility_bar';
    if (el.closest('header')) return 'header';
    if (el.closest('footer')) return 'footer';
    if (el.closest('#book-consultation')) return 'booking_card';
    if (el.closest('#faq')) return 'faq';
    if (el.closest('#google-reviews, .google-badge')) return 'reviews';
    const main = document.getElementById('main-content');
    const first = main?.querySelector(':scope > section, :scope > div');
    if (first && first.contains(el)) return 'hero';
    return 'body';
  };

  const pathOf = (href) => {
    try {
      const url = new URL(href, location.href);
      if (url.origin !== location.origin) return null;
      return url.pathname.toLowerCase();
    } catch { return null; }
  };

  const REVIEW_HOSTS = /(^|\.)google\.[a-z.]+$|(^|\.)g\.page$/;

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const where = locationOf(link);
    if (href.startsWith('tel:')) return trackEvent('phone_click', { cta_location: where });
    if (href.startsWith('mailto:')) return trackEvent('email_click', { cta_location: where });
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return trackEvent('whatsapp_click', { cta_location: where });
    if (href.endsWith('#book-consultation')) return trackEvent('booking_cta_click', { cta_location: where });
    let url;
    try { url = new URL(href, location.href); } catch { return; }
    if (url.origin !== location.origin) {
      // Outbound links are measured by GA4 enhanced measurement (click); only the Google reviews profile gets its own event.
      if (REVIEW_HOSTS.test(url.hostname) && /review|place|maps|g\.page/i.test(url.href)) trackEvent('review_link_click', { cta_location: where });
      return;
    }
    if (url.pathname === '/reviews/' || url.hash === '#google-reviews') trackEvent('review_link_click', { cta_location: where });
    if (url.pathname === '/contact-us/' && !url.hash) trackEvent('contact_cta_click', { cta_location: where });
    if (['header', 'utility_bar', 'mobile_menu', 'services_menu', 'footer'].includes(where)) {
      trackEvent('navigation_click', { navigation_location: where, link_path: pathOf(url.href) });
    }
  }, { capture: true });

  // Menus and the floating panels (widgets.js): one event when one goes from closed to open (aria-expanded flips to
  // true). The phone bar's accessibility button and the desktop launcher open the same panel; only the pressed one flips.
  [['mobile-menu-toggle', 'mobile_menu'], ['solutions-toggle', 'services_menu'], ['contact-widget-toggle', 'contact_widget'],
    ['a11y-widget-toggle', 'accessibility_widget'], ['a11y-bar-toggle', 'accessibility_widget']].forEach(([id, name]) => {
    const toggle = document.getElementById(id);
    if (!toggle) return;
    let open = toggle.getAttribute('aria-expanded') === 'true';
    new MutationObserver(() => {
      const now = toggle.getAttribute('aria-expanded') === 'true';
      if (now && !open) trackEvent('menu_open', { menu_name: name });
      open = now;
    }).observe(toggle, { attributes: true, attributeFilter: ['aria-expanded'] });
  });

  // FAQ: which question (its position, faq_1…), only when the visitor opens it. The first answer is open in the HTML
  // and the browser fires 'toggle' for it on load, so a toggle counts only right after a press on its summary.
  document.querySelectorAll('#faq details').forEach((item, index) => {
    let pressed = false;
    item.querySelector('summary')?.addEventListener('click', () => { pressed = true; });
    item.addEventListener('toggle', () => {
      if (pressed && item.open) trackEvent('faq_expand', { faq_id: `faq_${index + 1}` });
      pressed = false;
    });
  });

  // YouTube players load on the visitor's click (site.js). Progress inside the iframe is not measured (no JS API).
  document.addEventListener('click', (event) => {
    const player = event.target.closest?.('[data-youtube]');
    if (!player || !event.target.closest('a')) return;
    const type = player.closest('[data-video-set]')?.querySelector('[data-video-choice]') ? 'video_gallery' : 'video_feature';
    trackEvent('media_video_start', { video_type: type });
  }, { capture: true });
})();
