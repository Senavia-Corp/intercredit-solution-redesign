(() => {
  // Services mega menu: opens on hover, keyboard focus or click; a click pins it open.
  const solutionsNavigation = document.getElementById('solutions-navigation');
  const solutionsToggle = document.getElementById('solutions-toggle');
  const solutionsDropdown = document.getElementById('solutions-dropdown');
  if (solutionsNavigation && solutionsToggle && solutionsDropdown) {
    // Closed state is handled in CSS (visibility), so the open/close transition can run.
    solutionsDropdown.hidden = false;
    solutionsDropdown.inert = true;
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let pinned = false;
    let closeTimer;
    let quiet = false;
    const isOpen = () => solutionsDropdown.hasAttribute('data-open');
    const setSolutionsOpen = (open) => {
      clearTimeout(closeTimer);
      solutionsDropdown.toggleAttribute('data-open', open);
      // inert takes the closed panel out of the tab order at once, without waiting for the fade.
      solutionsDropdown.inert = !open;
      solutionsToggle.setAttribute('aria-expanded', String(open));
      if (!open) pinned = false;
    };
    solutionsToggle.addEventListener('click', () => {
      if (isOpen() && pinned) setSolutionsOpen(false);
      else { setSolutionsOpen(true); pinned = true; }
    });
    solutionsNavigation.addEventListener('pointerenter', () => { if (hover.matches) setSolutionsOpen(true); });
    solutionsNavigation.addEventListener('pointerleave', () => {
      if (!hover.matches || pinned || solutionsNavigation.contains(document.activeElement)) return;
      // Short delay so a diagonal move towards the panel does not close it.
      closeTimer = setTimeout(() => setSolutionsOpen(false), 140);
    });
    solutionsToggle.addEventListener('focus', () => {
      if (!quiet && solutionsToggle.matches(':focus-visible')) setSolutionsOpen(true);
    });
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
        quiet = true;
        solutionsToggle.focus();
        quiet = false;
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

  // Mobile navigation drawer
  const mobileNavigation = document.getElementById('mobile-navigation');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  if (mobileNavigation && mobileMenuToggle && mobileMenuClose) {
    const background = [...document.body.children].filter((element) => element !== mobileNavigation && element.tagName !== 'SCRIPT');
    const isOpen = () => !mobileNavigation.classList.contains('hidden');
    const setMobileNavigation = (open, restoreFocus = true) => {
      mobileNavigation.classList.toggle('hidden', !open);
      mobileMenuToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('overflow-hidden', open);
      background.forEach((element) => { element.inert = open; });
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
      heroVideoToggle.setAttribute('aria-label', playing ? 'Pause the office video' : 'Play the office video');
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
      storyPlayer.innerHTML = '<a id="testimonial-play" aria-label="Play client story ' + number + '" href="https://www.youtube.com/watch?v=' + id + '"><img src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" alt="" width="1280" height="720"/>' + playIcon + '</a>';
      storyTitle.textContent = 'Client story ' + number;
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

  // Anchors land 12px under the sticky header: site.css starts --ic-header-h at 81/85px, this keeps it exact.
  const siteHeader = document.querySelector('body > header');
  if (siteHeader) {
    const setHeaderHeight = () => document.documentElement.style.setProperty('--ic-header-h', siteHeader.offsetHeight + 'px');
    setHeaderHeight();
    if ('ResizeObserver' in window) new ResizeObserver(setHeaderHeight).observe(siteHeader);
    else window.addEventListener('resize', setHeaderHeight);
  }

  // Phones: the site's bottom bar steps aside while the booking card is on screen; the widget brings its own docked
  // bar and the phone in its footer. While away the bar is inert, and site.css hides it once it has slid out.
  const bookingCard = document.getElementById('book-consultation');
  const siteBar = document.querySelector('[data-site-bar]');
  if (bookingCard && siteBar && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      siteBar.toggleAttribute('data-off', entry.isIntersecting);
      siteBar.inert = entry.isIntersecting;
    }).observe(bookingCard);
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
      player.innerHTML = '<a aria-label="Play video: ' + title.replace(/"/g, '&quot;') + '" href="https://www.youtube.com/watch?v=' + id + '"><img alt="" height="720" src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" width="1280"/>' + playIcon + '</a>';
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
})();
