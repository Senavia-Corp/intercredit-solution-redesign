(() => {
  'use strict';
  // Docs and API: docs/motion-design-system/. Tokens live in motion.css.
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Global kill switch: <html data-motion-off>, or ?motion=off for QA. Nothing is hidden or animated.
  if (/[?&]motion=off(&|$)/.test(location.search)) root.setAttribute('data-motion-off', '');
  const off = root.hasAttribute('data-motion-off');
  const targets = new Map();
  const animations = new Set();
  const observed = new Set();
  let observer, tallObserver;
  const register = (element, variant = 'up', delay = 0, max = 240) => {
    // data-motion-off on an element (or an ancestor) keeps it static.
    if (!element || targets.has(element) || element.closest('[data-motion-off]')) return;
    // Avoid nesting reveals, which compounds opacity and delays.
    if ([...targets.keys()].some(parent => parent.contains(element) || element.contains(parent))) return;
    element.dataset.motion = variant;
    element.style.setProperty('--motion-delay', Math.min(delay, max) + 'ms');
    targets.set(element, { variant, delay });
  };
  const group = (selector, variant = 'up') => {
    document.querySelectorAll(selector).forEach((element, index) => register(element, variant, (index % 4) * 80));
  };
  const sections = [...document.querySelectorAll('main > section')];
  const hero = sections[0];
  // A page that declares data-reveal variants owns its choreography: the legacy selectors stand down.
  const migrated = !!document.querySelector('[data-reveal]:not([data-reveal=""])');
  if (!migrated) {
  // Section intros: eyebrow, title, copy. Leave navigational/sticky elements alone.
  sections.slice(1).forEach(section => {
    const heading = section.querySelector('h2');
    if (!heading) return;
    const intro = heading.parentElement;
    if (intro.matches('.space-y-3,.space-y-4')) {
      [...intro.children].forEach((element, index) => register(element, 'up', index * 80));
    }
  });
  // :has() throws in older engines; losing one stagger must not take the rest of the script down.
  try { group('#goal-selector .grid > div:has(> .goal-card-image), #goal-selector .grid > div:has(> div > .goal-card-image)'); } catch {}
  group('main > section:nth-of-type(2) .grid > div');
  group('#personalized-strategy .flex.flex-col > div');
  register(document.querySelector('#personalized-strategy .lg\\:col-span-5'), 'left');
  group('#financial-journey .lg\\:hidden > div');
  register(document.querySelector('#financial-journey .hidden.lg\\:block'), 'fade');
  register(document.querySelector('.authority-media'), 'fade');
  group('.authority-evidence > div');
  group('#solutions-architecture .p-6');
  register(document.querySelector('#founder-section img')?.parentElement, 'fade');
  [...(document.querySelector('#founder-section .lg\\:col-span-7')?.children || [])].forEach((element, index) => register(element, 'up', index * 80));
  register(document.querySelector('#client-proof [data-video-set]'), 'fade');
  group('main > section:not([id]) .md\\:grid-cols-3 > div');
  group('#faq details');
  }
  // Internal pages opt in per element (legacy: a bare data-reveal).
  group('[data-reveal=""]');
  if (!migrated) document.querySelectorAll('#consultation-booking h2').forEach(heading => {
    [...heading.parentElement.children].forEach((element,index) => register(element,'up',index*80));
  });
  document.querySelectorAll('#goal-selector .rounded-card-lg,#solutions-architecture .p-6,.authority-evidence > div').forEach(element => element.classList.add('motion-card'));

  // data-reveal API: data-reveal="rise|editorial|subtle|fade|media|line", optionally inside a
  // data-reveal-group ("" = by visible row, "sequence" = in document order). Registered after the
  // legacy selectors, so a page only changes once its markup opts in.
  const ms = value => parseFloat(value) * (/[^m]s\s*$/.test(value) ? 1000 : 1) || 0;
  const prop = (element, name) => getComputedStyle(element).getPropertyValue('--motion-' + name).trim();
  const token = (element, name) => ms(prop(element, name));
  const declared = [...document.querySelectorAll('[data-reveal]:not([data-reveal=""])')]
    .filter(element => /^(rise|editorial|subtle|fade|media|line)$/.test(element.dataset.reveal));
  const delays = new Map();
  new Set(declared.map(element => element.parentElement?.closest('[data-reveal-group]'))).forEach(group => {
    if (!group) return;
    const step = token(group, 'stagger');
    const items = declared.filter(element => element.parentElement.closest('[data-reveal-group]') === group);
    let row = 0, top = null;
    items.forEach((element, index) => {
      if (group.dataset.revealGroup === 'sequence') return delays.set(element, index * step);
      // Grid: delays run along a visible row and restart on the next one; a single column never waits.
      const rect = element.getBoundingClientRect(), y = Math.round(rect.top);
      // Same row when the tops are within half a card (cards are often nudged by a border or badge).
      row = top !== null && Math.abs(y - top) < rect.height / 2 ? row + 1 : 0;
      top = y;
      delays.set(element, row * step);
    });
  });
  const max = token(root, 'stagger-max') || 240;
  declared.forEach(element => {
    // Scaling media needs a frame that clips it; without one it only fades, so it cannot overflow.
    if (element.dataset.reveal === 'media' && !/hidden|clip/.test(getComputedStyle(element.parentElement).overflow)) {
      element.dataset.revealFallback = 'media';
      element.dataset.reveal = 'fade';
    }
    register(element, element.dataset.reveal, delays.get(element) || 0, max);
  });

  const show = element => {
    element.classList.remove('motion-pending');
    observer?.unobserve(element);
    tallObserver?.unobserve(element);
    observed.delete(element);
    if (!observed.size) { observer?.disconnect(); tallObserver?.disconnect(); }
  };
  const reveal = element => {
    element.classList.add('motion-revealing');
    show(element);
    const finish = event => {
      // Ignore transitions bubbling up from children (hover states inside a revealing card).
      if (event && event.target !== element) return;
      element.classList.remove('motion-revealing');
      element.removeEventListener('transitionend', finish);
    };
    element.addEventListener('transitionend', finish);
    setTimeout(() => finish(), element.dataset.reveal ? token(element, 'dur') + token(element, 'delay') + 100 : 1000);
  };
  const reset = () => {
    observer?.disconnect();
    tallObserver?.disconnect();
    observed.clear();
    targets.forEach((_, element) => {
      element.classList.remove('motion-pending','motion-revealing');
    });
    animations.forEach(animation => animation.cancel());
    animations.clear();
  };
  try {
    if (!off && !reduced.matches && 'IntersectionObserver' in window) {
      const onEntries = entries => {
        entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target); });
      };
      // The tall top margin counts everything above the fold as intersecting, so content skipped by
      // an anchor jump, a restored scroll position or a fast fling is revealed instead of staying hidden.
      observer = new IntersectionObserver(onEntries, { threshold: .12, rootMargin: '100000px 0px -24px 0px' });
      // Declared elements taller than most of the screen reveal when their top passes 75% of it
      // (12% of a very tall element would leave an empty-looking gap).
      tallObserver = new IntersectionObserver(onEntries, { threshold: 0, rootMargin: '100000px 0px -25% 0px' });
      const load = [];
      targets.forEach((_, element) => {
        const rect = element.getBoundingClientRect();
        // Visible content, anchors and restored scroll positions never wait.
        if (rect.width && rect.height && rect.top >= innerHeight) {
          element.classList.add('motion-pending');
          observed.add(element);
          (element.dataset.reveal && rect.height > innerHeight * .8 ? tallObserver : observer).observe(element);
        } else if (element.dataset.reveal && rect.width && rect.height && !element.matches('h1') && !element.querySelector('h1')) load.push(element);
      });
      // Declared content already on screen: a short entrance that never starts transparent and never
      // touches the h1 (keep the h1, the LCP element and primary CTAs out of data-reveal).
      load.forEach(element => {
        const variant = element.dataset.reveal, from = token(element, 'from');
        const animation = element.animate([
          { opacity: variant === 'line' ? 1 : +prop(root, 'load-opacity') || .35,
            translate: `0 ${from}px`, scale: variant === 'line' ? '0 1' : variant === 'media' ? prop(element, 'media-scale') : '1' },
          { opacity: 1, translate: '0 0', scale: '1' }
        ], { duration: token(element, 'dur'), delay: Math.min(delays.get(element) || 0, max), fill: 'backwards', easing: prop(root, 'ease') || 'ease' });
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => {});
      });
      // Hero starts immediately. Keep the LCP heading fully opaque. A hero that declares data-reveal owns its choreography.
      const legacyHero = !hero?.querySelector('[data-reveal]:not([data-reveal=""])');
      const heroColumn = legacyHero ? hero?.querySelector('.lg\\:col-span-7') : null;
      [...(heroColumn?.children || [])].slice(0,6).forEach((element,index) => {
        const heading = element.matches('h1');
        const animation = element.animate([
          { opacity: heading ? 1 : .35, translate: '0 12px' },
          { opacity: 1, translate: '0 0' }
        ], { duration: 620, delay: index * 80, fill: 'backwards', easing: 'cubic-bezier(.22,1,.36,1)' });
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => {});
      });
      const visual = legacyHero ? hero?.querySelector('.lg\\:col-span-5') : null;
      if (visual?.getBoundingClientRect().width) {
        const animation = visual.animate([{opacity:.5,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:620,delay:320,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => {});
      }
    }
  } catch { reset(); }
  reduced.addEventListener?.('change', reset);
  // Keyboard focus never lands on visually hidden content.
  document.addEventListener('focusin', event => {
    event.target.closest('.motion-pending') && show(event.target.closest('.motion-pending'));
    // An entrance still running around the focused control jumps to its end.
    animations.forEach(animation => animation.effect?.target?.contains(event.target) && animation.finish());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) reset();
  });
  // The header's scroll states (compact, hide on scroll down) live in site.js with the rest of the navigation.

  // Native details semantics retained; a short measured-height transition only on click.
  document.querySelectorAll('#faq details').forEach(details => {
    const summary = details.querySelector('summary');
    if (!summary) return;
    let animation, desired = details.open;
    summary.addEventListener('click', event => {
      if (off || reduced.matches || !details.animate) return;
      event.preventDefault();
      const from = details.getBoundingClientRect().height;
      const wasOpen = animation ? desired : details.open;
      animation?.cancel();
      desired = !wasOpen;
      details.toggleAttribute('data-closing', !desired);
      details.open = true;
      const style = getComputedStyle(details);
      const closed = summary.getBoundingClientRect().height + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      const to = desired ? details.getBoundingClientRect().height : closed;
      details.style.overflow = 'hidden';
      animation = details.animate([{height:from+'px'},{height:to+'px'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'});
      animations.add(animation);
      const current = animation;
      animation.finished.then(() => {
        if (animation !== current) return;
        details.open = desired;
        details.removeAttribute('data-closing');
        details.style.overflow = '';
        animations.delete(current);
        animation = null;
      }).catch(() => {
        animations.delete(current);
        if (animation === current) { details.open = desired; details.removeAttribute('data-closing'); details.style.overflow = ''; }
      });
    });
  });
})();
