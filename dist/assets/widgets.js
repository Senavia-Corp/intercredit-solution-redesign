/**
 * Floating widgets (markup: WIDGETS in scripts/build-pages.mjs, styles: «Floating widgets» in src/site.css).
 *
 * · Contact (bottom left, 640 px and up): Book a Consultation, Call Us Now, Send WhatsApp. On phones the same three
 *   live in the bottom bar.
 * · Accessibility (bottom right; on phones, the last button of the bottom bar): text size and seven display
 *   options. Settings stay in this browser only (localStorage ic_a11y_v1); the inline snippet in <head> applies
 *   them before the first paint on the next page.
 *
 * Panels are non-modal dialogs: one open at a time, Escape or a click outside closes them and focus goes back to
 * the button that opened them. Analytics (analytics.js) sees the opens through aria-expanded and the links through
 * their href; this file only reports accessibility changes, as fixed tokens.
 */
(() => {
  'use strict';
  const root = document.documentElement;
  const panels = [...document.querySelectorAll('[data-fw-panel]')];
  if (!panels.length) return;
  const backdrop = document.querySelector('[data-fw-backdrop]');
  const phone = window.matchMedia('(max-width: 639px)');
  const togglesFor = (panel) => [...document.querySelectorAll(`[data-fw-toggle][aria-controls="${panel.id}"]`)];
  let openPanel = null;

  // Homepage: while the hero (copy, trust card and trust rail) is on screen the contact launcher waits
  // (CSS: body.fw-hero); the hero's own Book a Consultation button is right there and the launcher would cover it.
  const hero = document.querySelector('[data-hero-rail]')?.closest('section');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => document.body.classList.toggle('fw-hero', entry.isIntersecting)).observe(hero);
  }
  let opener = null;

  const close = (returnFocus = true) => {
    if (!openPanel) return;
    const panel = openPanel;
    openPanel = null;
    panel.hidden = true;
    togglesFor(panel).forEach((button) => button.setAttribute('aria-expanded', 'false'));
    if (backdrop) backdrop.hidden = true;
    root.classList.remove('fw-sheet-open');
    if (returnFocus && opener && opener.isConnected && opener.offsetParent !== null) opener.focus({ preventScroll: true });
    opener = null;
  };

  const open = (panel, button) => {
    if (openPanel === panel) return;
    close(false);
    openPanel = panel;
    opener = button;
    panel.hidden = false;
    // Only the pressed button reports «expanded» (the phone bar and the desktop launcher share the accessibility
    // panel, and only one of them is visible), so analytics counts one open.
    button.setAttribute('aria-expanded', 'true');
    // On phones the accessibility panel is a bottom sheet over the page, with a backdrop.
    const sheet = phone.matches && panel.id === 'a11y-panel';
    if (backdrop) backdrop.hidden = !sheet;
    root.classList.toggle('fw-sheet-open', sheet);
    panel.focus({ preventScroll: true });
  };

  document.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-fw-toggle]');
    if (toggle) {
      const panel = document.getElementById(toggle.getAttribute('aria-controls'));
      if (!panel) return;
      if (openPanel === panel) close(); else open(panel, toggle);
      return;
    }
    if (event.target.closest('[data-fw-close]')) return close();
    if (!openPanel) return;
    // A contact option was chosen (same-page booking, phone, WhatsApp): the panel has done its job.
    if (openPanel.contains(event.target)) {
      if (event.target.closest('.fw-option')) close(false);
      return;
    }
    close(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openPanel) {
      event.preventDefault();
      close();
    }
  });
  // Tabbing out of a panel closes it (it is not modal), without pulling focus back.
  document.addEventListener('focusin', (event) => {
    if (!openPanel || openPanel.contains(event.target)) return;
    if (event.target.closest?.('[data-fw-toggle]')?.getAttribute('aria-controls') === openPanel.id) return;
    close(false);
  });
  phone.addEventListener?.('change', () => close(false));

  // ---------- Accessibility settings ----------
  const KEY = 'ic_a11y_v1';
  const FEATURES = {
    contrast: 'high_contrast', font: 'readable_font', spacing: 'text_spacing', links: 'highlight_links',
    motion: 'reduce_motion', focus: 'strong_focus', cursor: 'large_cursor',
  };
  const SIZE_MIN = 100;
  const SIZE_MAX = 150;
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch { return {}; }
  };
  const settings = read();
  const save = () => {
    const kept = {};
    if (settings.size > SIZE_MIN) kept.size = settings.size;
    for (const key of Object.keys(FEATURES)) if (settings[key]) kept[key] = 1;
    try {
      if (Object.keys(kept).length) localStorage.setItem(KEY, JSON.stringify(kept));
      else localStorage.removeItem(KEY);
    } catch { /* private mode: the settings last for this page only */ }
  };
  const track = (token) => window.icAnalytics?.trackEvent?.('accessibility_change', { a11y_feature: token });

  const sizeValue = document.querySelector('[data-a11y-size-value]');
  const sizeButtons = [...document.querySelectorAll('[data-a11y-size]')];
  const switches = [...document.querySelectorAll('[data-a11y]')];

  const pauseMotion = () => {
    document.querySelectorAll('video').forEach((video) => { if (!video.paused) video.pause(); });
    document.getAnimations?.().forEach((animation) => { try { animation.finish(); } catch { animation.cancel(); } });
  };

  const render = () => {
    const size = Math.min(SIZE_MAX, Math.max(SIZE_MIN, Number(settings.size) || SIZE_MIN));
    settings.size = size;
    root.style.fontSize = size > SIZE_MIN ? `${size}%` : '';
    if (sizeValue) sizeValue.textContent = `${size}%`;
    sizeButtons.forEach((button) => {
      const step = Number(button.dataset.a11ySize);
      button.disabled = step < 0 ? size <= SIZE_MIN : size >= SIZE_MAX;
    });
    for (const key of Object.keys(FEATURES)) {
      root.classList.toggle(`a11y-${key}`, !!settings[key]);
    }
    switches.forEach((input) => { input.checked = !!settings[input.dataset.a11y]; });
  };

  sizeButtons.forEach((button) => button.addEventListener('click', () => {
    settings.size = (Number(settings.size) || SIZE_MIN) + Number(button.dataset.a11ySize);
    render();
    save();
    track(`text_size_${settings.size}`);
    // A disabled button loses focus; keep the visitor inside the stepper.
    if (button.disabled) sizeButtons.find((other) => !other.disabled)?.focus();
  }));
  switches.forEach((input) => input.addEventListener('change', () => {
    const key = input.dataset.a11y;
    if (!FEATURES[key]) return;
    settings[key] = input.checked ? 1 : 0;
    render();
    save();
    if (key === 'motion' && input.checked) pauseMotion();
    track(`${FEATURES[key]}_${input.checked ? 'on' : 'off'}`);
  }));
  document.querySelector('[data-a11y-reset]')?.addEventListener('click', () => {
    for (const key of Object.keys(settings)) delete settings[key];
    render();
    save();
    track('reset');
  });
  render();
})();
