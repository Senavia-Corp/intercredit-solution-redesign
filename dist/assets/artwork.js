// Hero artwork behaviour (docs/service-graphics-system/07-TECHNICAL-ARCHITECTURE.md).
// The sequence itself is CSS. This file only: starts the ambient loop once the sequence ends,
// pauses everything while the artwork is off screen, and runs the pause / play button (WCAG 2.2.2).
// No JS = the CSS sequence plays once and stays on the final composition.
(() => {
  // Authored sequence length; data-pace="brisk" (heroes) plays it at --art-tempo (.34) in artwork.css.
  const SEQUENCE_MS = { base: 8200, brisk: 2800 };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Global motion switch (see motion.css): no ambient loop.
  const off = document.documentElement.hasAttribute('data-motion-off') || /[?&]motion=off(&|$)/.test(location.search);
  const arts = document.querySelectorAll('.ic-art');
  if (!arts.length) return;

  arts.forEach((art) => {
    const button = art.querySelector('[data-art-toggle]');
    const label = button?.querySelector('.ic-art-toggle-label');
    let timer = 0;

    const scheduleAmbient = () => {
      clearTimeout(timer);
      art.removeAttribute('data-ambient');
      if (off || reduce.matches || art.dataset.loop === 'off') return;
      timer = setTimeout(() => art.setAttribute('data-ambient', 'on'), SEQUENCE_MS[art.dataset.pace] || SEQUENCE_MS.base);
    };

    const setPaused = (paused) => {
      if (!button) return;
      button.setAttribute('aria-pressed', String(paused));
      const es = document.documentElement.lang === 'es';
      label.textContent = paused ? (es ? 'Reproducir animación' : 'Play animation') : (es ? 'Pausar animación' : 'Pause animation');
    };

    // Pause = jump to the finished composition and stop. Play = replay the sequence from the start.
    button?.addEventListener('click', () => {
      const paused = button.getAttribute('aria-pressed') === 'true';
      if (paused) {
        art.removeAttribute('data-state');
        // Removing «animation: none» restarts every CSS animation from its first frame.
        scheduleAmbient();
      } else {
        clearTimeout(timer);
        art.removeAttribute('data-ambient');
        art.setAttribute('data-state', 'static');
      }
      setPaused(!paused);
    });

    // Review controls (preview page only): restart without changing the pause state.
    art.addEventListener('artwork:restart', () => {
      art.setAttribute('data-state', 'static');
      void art.offsetWidth;
      art.removeAttribute('data-state');
      setPaused(false);
      scheduleAmbient();
    });

    // Off screen, everything holds still (an artwork that starts below the fold waits at its first
    // frame and plays when it is first seen); the ambient loop is timed from that first sight.
    if ('IntersectionObserver' in window) {
      let seen = false;
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          art.removeAttribute('data-offscreen');
          if (!seen) { seen = true; scheduleAmbient(); }
        } else art.setAttribute('data-offscreen', '');
      }).observe(art);
    } else scheduleAmbient();
  });
})();
