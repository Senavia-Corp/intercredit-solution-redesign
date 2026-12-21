(() => {
  // Header menus (Services, Resources, language) open with a click, Enter or ArrowDown, never on hover, and only one
  // is open at a time: each announces itself with a 'site:menu' event and the others close.
  const announceMenu = (id) => document.dispatchEvent(new CustomEvent('site:menu', { detail: id }));

  // Services mega menu.
  const solutionsNavigation = document.getElementById('solutions-navigation');
  const solutionsToggle = document.getElementById('solutions-toggle');
  const solutionsDropdown = document.getElementById('solutions-dropdown');
  if (solutionsNavigation && solutionsToggle && solutionsDropdown) {
    // Closed state is handled in CSS (visibility), so the open/close transition can run.
    solutionsDropdown.hidden = false;
    solutionsDropdown.inert = true;
    const isOpen = () => solutionsDropdown.hasAttribute('data-open');
    const setSolutionsOpen = (open) => {
      solutionsDropdown.toggleAttribute('data-open', open);
      // inert takes the closed panel out of the tab order at once, without waiting for the fade.
      solutionsDropdown.inert = !open;
      solutionsToggle.setAttribute('aria-expanded', String(open));
      if (open) announceMenu('services');
    };
    document.addEventListener('site:menu', (event) => { if (event.detail !== 'services' && isOpen()) setSolutionsOpen(false); });
    solutionsToggle.addEventListener('click', () => setSolutionsOpen(!isOpen()));
    solutionsToggle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSolutionsOpen(true);
        solutionsDropdown.querySelector('[role="tab"][aria-selected="true"]')?.focus();
      }
    });
    solutionsNavigation.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setSolutionsOpen(false);
        solutionsToggle.focus();
      }
    });
    solutionsNavigation.addEventListener('focusout', (event) => {
      if (!solutionsNavigation.contains(event.relatedTarget)) setSolutionsOpen(false);
    });
    // A pointer press must not blur the toggle, or focusout closes the menu before the click lands.
    solutionsDropdown.addEventListener('mousedown', (event) => event.preventDefault());
    solutionsDropdown.addEventListener('click', (event) => {
      if (event.target.closest('a')) setSolutionsOpen(false);
    });
    document.addEventListener('click', (event) => {
      if (!solutionsNavigation.contains(event.target)) setSolutionsOpen(false);
    });

    // Goals are vertical tabs: hover, focus or click shows that goal's services.
    const tabs = [...solutionsDropdown.querySelectorAll('[role="tab"]')];
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let intent;
    const selectGoal = (tab) => {
      tabs.forEach((other) => {
        const selected = other === tab;
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        document.getElementById(other.getAttribute('aria-controls')).hidden = !selected;
      });
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectGoal(tab));
      tab.addEventListener('focus', () => selectGoal(tab));
      tab.addEventListener('pointerenter', () => {
        if (!hover.matches) return;
        clearTimeout(intent);
        intent = setTimeout(() => selectGoal(tab), 70);
      });
      tab.addEventListener('pointerleave', () => clearTimeout(intent));
      tab.addEventListener('keydown', (event) => {
        const target = { ArrowDown: tabs[(index + 1) % tabs.length], ArrowUp: tabs[(index - 1 + tabs.length) % tabs.length], Home: tabs[0], End: tabs[tabs.length - 1] }[event.key];
        if (!target) return;
        event.preventDefault();
        target.focus();
      });
    });
  }

  // Small header dropdowns (Resources, language): a button and a list of links (disclosure pattern).
  document.querySelectorAll('[data-dd]').forEach((dd, index) => {
    const button = dd.querySelector('button');
    const panel = dd.querySelector('.nav-dd-panel');
    if (!button || !panel) return;
    const id = `dd-${index}`;
    const links = () => [...panel.querySelectorAll('a')];
    panel.inert = true;
    const isOpen = () => panel.hasAttribute('data-open');
    const setOpen = (open) => {
      panel.toggleAttribute('data-open', open);
      panel.inert = !open;
      button.setAttribute('aria-expanded', String(open));
      if (open) announceMenu(id);
    };
    document.addEventListener('site:menu', (event) => { if (event.detail !== id && isOpen()) setOpen(false); });
    button.addEventListener('click', () => setOpen(!isOpen()));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); event.stopPropagation(); setOpen(true); links()[0]?.focus(); }
    });
    dd.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); return; }
      const items = links();
      const at = items.indexOf(document.activeElement);
      if (at < 0 || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[event.key];
      items[(next + items.length) % items.length].focus();
    });
    dd.addEventListener('focusout', (event) => { if (!dd.contains(event.relatedTarget)) setOpen(false); });
    panel.addEventListener('mousedown', (event) => event.preventDefault());
    document.addEventListener('click', (event) => { if (!dd.contains(event.target) && isOpen()) setOpen(false); });
  });

  // Mobile navigation drawer
  const mobileNavigation = document.getElementById('mobile-navigation');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  if (mobileNavigation && mobileMenuToggle && mobileMenuClose) {
    const background = [...document.body.children].filter((element) => element !== mobileNavigation && element.tagName !== 'SCRIPT');
    const isOpen = () => !mobileNavigation.classList.contains('hidden') && !mobileNavigation.hasAttribute('data-closing');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let closing;
    const setMobileNavigation = (open, restoreFocus = true) => {
      clearTimeout(closing);
      if (open) mobileNavigation.classList.remove('hidden');
      // Slides out for 200 ms before it is hidden (at once when reduced motion is asked for).
      mobileNavigation.toggleAttribute('data-closing', !open);
      if (!open) closing = setTimeout(() => { mobileNavigation.classList.add('hidden'); mobileNavigation.removeAttribute('data-closing'); }, calm.matches ? 0 : 200);
      mobileMenuToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('overflow-hidden', open);
      background.forEach((element) => { element.inert = open; });
      setBarAway('menu', open);
      if (open) mobileMenuClose.focus();
      else if (restoreFocus) mobileMenuToggle.focus();
    };
    mobileMenuToggle.addEventListener('click', () => setMobileNavigation(true));
    mobileMenuClose.addEventListener('click', () => setMobileNavigation(false));
    mobileNavigation.addEventListener('click', (event) => {
      if (event.target === mobileNavigation) setMobileNavigation(false);
      else if (event.target.closest('a')) setMobileNavigation(false, false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) setMobileNavigation(false);
    });
    // The drawer does not exist at desktop widths; never leave the page locked behind it.
    const desktop = window.matchMedia('(min-width: 1280px)');
    desktop.addEventListener?.('change', (event) => {
      if (event.matches && isOpen()) setMobileNavigation(false, false);
    });
    // Coming back with the browser's Back button (page cache) never shows a menu left open.
    window.addEventListener('pageshow', (event) => {
      if (event.persisted && isOpen()) setMobileNavigation(false, false);
    });
  }

  // Hero video (one element: background from 1024px, a 16:9 clip under the header below it). Started here, not with
  // the autoplay attribute, so it never moves for reduced motion or Save-Data / 2G visitors: they keep the poster and
  // a working play button. It pauses while off screen and resumes only if the visitor had not paused it. Nothing here
  // reloads or seeks, so scrolling, resizing, the menu and the header never restart it.
  const heroVideo = document.getElementById('hero-background-video');
  const heroVideoToggle = document.getElementById('hero-video-toggle');
  const heroVideoToggleIcon = document.getElementById('hero-video-toggle-icon');
  if (heroVideo && heroVideoToggle && heroVideoToggleIcon) {
    const connection = navigator.connection || {};
    const lightData = connection.saveData === true || /(^|-)2g$/.test(connection.effectiveType || '');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let wanted = !reducedMotion.matches && !lightData; // false once the visitor pauses, true once they press play
    let onScreen = true;
    const syncHeroVideoState = () => {
      const playing = !heroVideo.paused;
      heroVideoToggleIcon.textContent = playing ? 'pause' : 'play_arrow';
      heroVideoToggle.setAttribute('aria-label', document.documentElement.lang === 'es' ? (playing ? 'Pausar el video de la oficina' : 'Reproducir el video de la oficina') : (playing ? 'Pause the office video' : 'Play the office video'));
    };
    const playHero = () => heroVideo.play().catch(syncHeroVideoState);
    heroVideo.addEventListener('play', syncHeroVideoState);
    heroVideo.addEventListener('pause', syncHeroVideoState);
    syncHeroVideoState();
    if (wanted) playHero();
    heroVideoToggle.addEventListener('click', () => {
      wanted = heroVideo.paused;
      if (wanted) playHero();
      else heroVideo.pause();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (!onScreen) { if (!heroVideo.paused) heroVideo.pause(); }
        else if (wanted && heroVideo.paused) playHero();
      }, { threshold: 0.15 }).observe(heroVideo);
    }
  }

  const playIcon = '<span class="testimonial-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';
  const playYouTube = (container, id, title) => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&cc_load_policy=1';
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    container.replaceChildren(frame);
    frame.focus();
  };

  // Client stories
  const storyIds = ['0xNgJalGbg8', 'U_I_pAV_Hlk', 'ZwkhIzVObus'];
  const storyPlayer = document.getElementById('testimonial-player');
  const storyTitle = document.getElementById('testimonial-title');
  const storyCount = document.getElementById('testimonial-count');
  const storyLink = document.getElementById('testimonial-youtube');
  const storyChoices = [...document.querySelectorAll('.testimonial-choice')];
  if (storyPlayer && storyTitle && storyCount && storyLink) {
    let selectedStory = 0;
    const selectStory = (index) => {
      selectedStory = (index + storyIds.length) % storyIds.length;
      const id = storyIds[selectedStory];
      const number = String(selectedStory + 1).padStart(2, '0');
      const es = document.documentElement.lang === 'es';
      storyPlayer.innerHTML = '<a id="testimonial-play" aria-label="' + (es ? 'Reproducir la historia de cliente ' : 'Play client story ') + number + '" href="https://www.youtube.com/watch?v=' + id + '"><img src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" alt="" width="1280" height="720"/>' + playIcon + '</a>';
      storyTitle.textContent = (es ? 'Historia de cliente ' : 'Client story ') + number;
      storyCount.textContent = number + ' / 03';
      storyLink.href = 'https://www.youtube.com/watch?v=' + id;
      storyChoices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selectedStory)));
    };
    storyChoices.forEach((button, i) => button.addEventListener('click', () => selectStory(i)));
    document.getElementById('testimonial-prev')?.addEventListener('click', () => selectStory(selectedStory - 1));
    document.getElementById('testimonial-next')?.addEventListener('click', () => selectStory(selectedStory + 1));
    storyPlayer.addEventListener('click', (event) => {
      if (!event.target.closest('#testimonial-play')) return;
      event.preventDefault();
      playYouTube(storyPlayer, storyIds[selectedStory], 'InterCredit client story ' + (selectedStory + 1));
    });
  }

  // Header and phone bar while scrolling. One passive scroll listener, at most one update per frame.
  //  · Every width: past 48px the header gets its «scrolled» look (shadow); it drops it again under 8px, so the
  //    look does not flicker around one threshold.
  //  · From 1280 (desktop menu): the header tucks into its 60px compact bar (site.css, transform only).
  //  · Below 1280: it slides away after 10px of reading down and comes back after 10px of scrolling up. It stays
  //    while the menu is open, while something in it has keyboard focus, and while a text field has focus (the
  //    on-screen keyboard scrolls the page by itself).
  //  · Phones: the bottom bar steps aside while the booking card is on screen, while a text field has focus and
  //    while the menu is open. While away it is inert, and site.css hides it once it has slid out.
  const siteHeader = document.querySelector('[data-site-header]');
  const siteBar = document.querySelector('[data-site-bar]');
  const menuPanel = document.getElementById('mobile-navigation');
  const isTyping = () => !!document.activeElement?.matches?.('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable=""], [contenteditable="true"]');
  const menuOpen = () => !!menuPanel && !menuPanel.classList.contains('hidden');
  const barReasons = new Set();
  const setBarAway = (reason, away) => {
    if (!siteBar) return;
    if (away) barReasons.add(reason); else barReasons.delete(reason);
    const off = barReasons.size > 0;
    siteBar.toggleAttribute('data-off', off);
    siteBar.inert = off;
  };
  if (siteHeader) {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const utilityBar = document.querySelector('.utility-bar');
    const SCROLLED_ON = 48;
    const SCROLLED_OFF = 8;
    const TRAVEL = 10;
    let anchorY = Math.max(0, window.scrollY);
    let scrolled = false;
    let hidden = false;
    let queued = false;
    const apply = () => {
      siteHeader.classList.toggle('is-scrolled', scrolled);
      siteHeader.classList.toggle('is-compact', scrolled && desktop.matches);
      siteHeader.classList.toggle('is-hidden', hidden);
      siteHeader.dataset.state = hidden ? 'hidden' : scrolled ? (desktop.matches ? 'compact' : 'scrolled') : 'top';
    };
    const update = () => {
      queued = false;
      const y = Math.max(0, window.scrollY);
      if (!scrolled && y > SCROLLED_ON) scrolled = true;
      else if (scrolled && y < SCROLLED_OFF) scrolled = false;
      // Until the header has left its place in the page it never hides (the top of the page is always whole).
      // (offsetTop of a stuck sticky element moves with it, so measure from the bar above it.)
      const nearTop = y <= (utilityBar ? utilityBar.offsetHeight : 0) + siteHeader.offsetHeight;
      if (desktop.matches || nearTop || menuOpen() || siteHeader.contains(document.activeElement)) {
        hidden = false;
        anchorY = y;
      } else if (isTyping()) {
        anchorY = y;
      } else if (y - anchorY > TRAVEL) {
        hidden = true;
        anchorY = y;
      } else if (anchorY - y > TRAVEL) {
        hidden = false;
        anchorY = y;
      } else if ((hidden && y > anchorY) || (!hidden && y < anchorY)) {
        // Still travelling the same way: measure the next turn from the furthest point.
        anchorY = y;
      }
      apply();
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', queue, { passive: true });
    desktop.addEventListener?.('change', queue);
    // Tabbing back into a hidden header brings it back.
    siteHeader.addEventListener('focusin', () => { if (hidden) { hidden = false; apply(); } });
    update();
  }
  if (siteBar) {
    const phone = window.matchMedia('(max-width: 639px)');
    document.addEventListener('focusin', () => setBarAway('typing', phone.matches && isTyping()));
    document.addEventListener('focusout', () => setTimeout(() => setBarAway('typing', phone.matches && isTyping()), 0));
  }

  // Phones: the site's bottom bar steps aside while the booking card is on screen; the widget brings its own docked
  // bar and the phone in its footer.
  const bookingCard = document.getElementById('book-consultation');
  if (bookingCard && siteBar && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => setBarAway('booking', entry.isIntersecting)).observe(bookingCard);
  }

  // Online booking while the native engine is finished: OnceHub (ScheduleOnce), as on the live site. Its script
  // loads only when the calendar is near the screen.
  const scheduler = document.getElementById('SOIDIV_InterCreditSolution');
  if (scheduler) {
    let requested = false;
    const loadScheduler = () => {
      if (requested) return;
      requested = true;
      const script = document.createElement('script');
      script.src = 'https://cdn.oncehub.com/mergedjs/so.js';
      document.body.appendChild(script);
    };
    if ('IntersectionObserver' in window) {
      const nearby = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) { loadScheduler(); nearby.disconnect(); }
      }, { rootMargin: '800px 0px' });
      nearby.observe(scheduler);
    } else loadScheduler();
  }

  // Online booking: SENAVIA's booking engine, in its two-column layout (layout 'split', inline only). The widget is
  // imported only when the card is near the screen and mounts over the phone fallback inside [data-booking-widget];
  // if it cannot load, the fallback stays. Length and language change inside the widget, which keeps what was typed,
  // so the page never mounts it again. To revert to the phone only: BOOKING_LIVE = false (nothing is imported).
  const BOOKING_LIVE = true;
  const WIDGET_URL = 'https://booking.intercreditsolution.com/widget/v1/booking-widget.js';
  const bookingBox = document.querySelector('[data-booking-widget]');
  if (bookingBox && BOOKING_LIVE) {
    // Only the real domain books for real. Previews show sample times, unless ?booking=live (the smoke test).
    const productionHost = ['intercreditsolution.com', 'www.intercreditsolution.com'].includes(location.hostname);
    const demo = !productionHost && new URLSearchParams(location.search).get('booking') !== 'live';
    // In demo the engine is not asked, so the widget would fall back to its neutral sample form (a required «Company
    // name» and no checkboxes). The preview has to look like the real form for the usability test (spec §9.5): the
    // same fields and the 2 checkboxes, with the texts of the engine's consent-texts.ts (version '2026-12-19').
    // Only the demo uses these; the real form always gets its texts from the engine.
    // Per length and language, the names and minutes of the engine's seed (seed-intercredit-prod.sql), so the demo
    // shows 15 · 30 · 60 and no «free» (spec §8). The engine merges these over DEMO_EVENT_TYPE in its split mode.
    const DEMO_EVENT_TYPES = Object.fromEntries([15, 30, 60].map((min) => ['consultation-' + min, {
      en: { name: min + '-Minute Consultation', durationMinutes: min },
      es: { name: 'Consulta de ' + min + ' minutos', durationMinutes: min },
    }]));
    const DEMO_EVENT_TYPE = {
      questions: [{ id: 'message', label: 'Note', type: 'textarea', required: false, maxLength: 1000 }],
      consent: {
        version: 'demo', smsEnabled: true, termsRequired: true,
        links: { privacy: '/privacy-policy/', terms: '/terms-and-conditions/', smsTerms: '/terms-and-conditions/#sms' },
        en: {
          smsLead: 'Appointment & Support Texts · Optional.',
          sms: 'I agree to receive texts from InterCredit Solution LLC at this number about my appointments and support requests. '
            + 'Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for help. '
            + 'Consent is not required to book or purchase services. {privacy}Privacy Policy{/privacy} · {smsTerms}Terms{/smsTerms}',
          termsLead: 'Privacy & Terms · Required.',
          terms: "I have read InterCredit Solution's {privacy}Privacy Policy{/privacy} and {terms}Terms and Conditions{/terms}.",
        },
        es: {
          smsLead: 'Mensajes de texto de citas y atención · Opcional.',
          sms: 'Acepto recibir mensajes de texto de InterCredit Solution LLC en este número sobre mis citas y solicitudes de ayuda. '
            + 'La frecuencia de los mensajes puede variar. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para darse de baja o HELP para obtener ayuda. '
            + 'Puede reservar y contratar servicios sin aceptar estos mensajes. '
            + '{privacy}Política de privacidad{/privacy} (en inglés) · {smsTerms}Términos{/smsTerms} (en inglés)',
          termsLead: 'Privacidad y Términos · Obligatorio.',
          terms: 'He leído la {privacy}Política de privacidad{/privacy} (en inglés) y los {terms}Términos y condiciones{/terms} (en inglés) de InterCredit Solution.',
        },
      },
    };
    // The widget's docked bar (.bws-dock) carries [hidden] whenever it is not shown. body.bw-dock-on lifts the UserWay button
    // above it (site.css). Read from the bar itself, so the page does not depend on the widget setting the class;
    // if the widget sets it too, both agree.
    const watchDock = () => {
      const sync = () => document.body.classList.toggle('bw-dock-on', !!bookingBox.querySelector('.bws-dock:not([hidden])'));
      new MutationObserver(sync).observe(bookingBox, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
      sync();
    };
    const showWidget = () => import(WIDGET_URL)
      .then(({ mount }) => mount(bookingBox, {
        tenant: 'intercredit',
        mode: 'inline',
        layout: 'split',
        eventTypes: ['consultation-15', 'consultation-30', 'consultation-60'],
        eventType: 'consultation-30',
        langs: ['en', 'es'],
        lang: document.documentElement.lang,
        defaultCountry: 'US',
        requirePhone: true,
        demo,
        demoEventType: DEMO_EVENT_TYPE,
        demoEventTypes: DEMO_EVENT_TYPES,
        fallbackUrl: 'tel:+17862205838',
        fallbackLabel: 'Call (786) 220-5838',
      }))
      .then(() => {
        // The widget sizes itself from here on: the height reserved for the fallback would leave a gap under the
        // shorter confirmation.
        bookingBox.classList.remove('booking-mount-fallback');
        watchDock();
      })
      .catch((error) => console.warn(error?.name || 'Error'));
    if ('IntersectionObserver' in window) {
      const nearby = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) { nearby.disconnect(); showWidget(); }
      }, { rootMargin: '800px 0px' });
      nearby.observe(bookingBox);
    } else showWidget();
  }

  // Carousels are native scroll-snap rows; the arrows only scroll them.
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-carousel-track]');
    if (!track) return;
    const step = (direction) => track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: 'smooth' });
    carousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => step(-1));
    carousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => step(1));
  });

  // Ambient videos play only while visible, and never when reduced motion is requested.
  const ambientVideos = document.querySelectorAll('[data-ambient-video]');
  if (ambientVideos.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    }), { threshold: 0.35 });
    ambientVideos.forEach((video) => watcher.observe(video));
  }

  // Video sets: a list of choices swaps what the player next to it will play.
  document.querySelectorAll('[data-video-set]').forEach((set) => {
    const player = set.querySelector('[data-youtube]');
    const choices = [...set.querySelectorAll('[data-video-choice]')];
    if (!player) return;
    choices.forEach((choice) => choice.addEventListener('click', () => {
      const { id, title, meta } = choice.dataset;
      player.dataset.youtube = id;
      player.dataset.title = title;
      player.innerHTML = '<a aria-label="' + (document.documentElement.lang === 'es' ? 'Reproducir video: ' : 'Play video: ') + title.replace(/"/g, '&quot;') + '" href="https://www.youtube.com/watch?v=' + id + '"><img alt="" height="720" src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" width="1280"/>' + playIcon + '</a>';
      const heading = set.querySelector('[data-video-title]');
      const details = set.querySelector('[data-video-meta]');
      const link = set.querySelector('[data-video-link]');
      if (heading) heading.textContent = title;
      if (details) details.textContent = meta;
      if (link) link.href = 'https://www.youtube.com/watch?v=' + id;
      choices.forEach((other) => other.setAttribute('aria-pressed', String(other === choice)));
    }));
  });

  // Standalone videos: the player loads only after the visitor presses play.
  document.querySelectorAll('[data-youtube]').forEach((player) => {
    player.addEventListener('click', (event) => {
      if (!event.target.closest('a')) return;
      event.preventDefault();
      playYouTube(player, player.dataset.youtube, player.dataset.title || 'InterCredit video');
    });
  });

  // Utility bar ticker (plan of 21-dic). The HTML carries one list; this clones it for the loop (aria-hidden, inert)
  // and runs the ticker only when motion is welcome. Reduced motion, from the system or from the accessibility panel
  // (html.a11y-motion, which can change while the page is open), keeps the still bar. Speed is constant in px/s, so
  // adding phrases does not make it faster. A pause with the button lasts for the visit (sessionStorage).
  const ticker = document.querySelector('.utility-bar[data-ticker]');
  const tickerRail = ticker?.querySelector('.ub-rail');
  const tickerList = tickerRail?.querySelector('.ub-list');
  if (ticker && tickerRail && tickerList) {
    const root = document.documentElement;
    const viewport = ticker.querySelector('.ub-viewport');
    const toggle = ticker.querySelector('[data-ub-toggle]');
    const calmQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const PAUSE_KEY = 'ic_ub_paused';
    let clone = null;
    const calm = () => calmQuery.matches || root.classList.contains('a11y-motion');
    const setDuration = () => {
      const pxPerSecond = window.innerWidth < 640 ? 32 : 40;
      tickerRail.style.setProperty('--ub-dur', `${(tickerList.offsetWidth / pxPerSecond).toFixed(2)}s`);
    };
    const setPaused = (paused, remember) => {
      ticker.toggleAttribute('data-paused', paused);
      toggle?.setAttribute('aria-pressed', String(paused));
      if (!remember) return;
      try {
        if (paused) sessionStorage.setItem(PAUSE_KEY, '1');
        else sessionStorage.removeItem(PAUSE_KEY);
      } catch { /* private mode: the pause lasts for this page only */ }
    };
    const apply = () => {
      const on = !calm();
      if (on === (ticker.dataset.ticker === 'on')) return;
      if (on) {
        clone = tickerList.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.inert = true;
        tickerRail.append(clone);
      } else {
        clone?.remove();
        clone = null;
      }
      ticker.dataset.ticker = on ? 'on' : 'off';
      if (toggle) toggle.hidden = !on;
      if (on) setDuration();
    };
    let remembered = false;
    try { remembered = sessionStorage.getItem(PAUSE_KEY) === '1'; } catch { /* no storage */ }
    setPaused(remembered, false);
    apply();
    toggle?.addEventListener('click', () => setPaused(!ticker.hasAttribute('data-paused'), true));
    calmQuery.addEventListener?.('change', apply);
    new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['class'] });
    if ('ResizeObserver' in window) new ResizeObserver(() => { if (ticker.dataset.ticker === 'on') setDuration(); }).observe(tickerList);
    // A link reached with the keyboard is brought into view: the rail jumps to it and stays paused while it has focus
    // (CSS :focus-within). The browser may also scroll the clipped viewport to reveal it; that scroll is undone.
    tickerRail.addEventListener('focusin', (event) => {
      if (ticker.dataset.ticker !== 'on') return;
      const item = event.target.closest('.ub-item');
      const animation = tickerRail.getAnimations?.().find((a) => a.animationName === 'ub-marquee');
      if (!item || !animation) return;
      const duration = Number(animation.effect.getComputedTiming().duration) || 0;
      const width = tickerList.offsetWidth;
      if (duration && width) animation.currentTime = (Math.max(0, item.offsetLeft - 24) / width) * duration;
      viewport.scrollLeft = 0;
      requestAnimationFrame(() => { viewport.scrollLeft = 0; });
    });
  }
})();
