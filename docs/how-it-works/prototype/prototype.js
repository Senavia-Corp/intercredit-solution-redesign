// How It Works prototype: ProcessStatePanel behaviour (the planned process.js, ~50 lines).
// Without JS the panel shows its last state (Guidance) and every step is readable in the column.
(() => {
  const panel = document.querySelector('[data-pp]');
  const steps = [...document.querySelectorAll('.hiw-step[data-step]')];
  if (panel) {
    const tabs = [...panel.querySelectorAll('[data-pp-tab]')];
    const show = (id, { focus = false } = {}) => {
      if (panel.dataset.active === id) return;
      panel.dataset.active = id;
      panel.setAttribute('data-animate', '');
      panel.querySelectorAll('.pp-state-wrap').forEach((s) => s.classList.toggle('is-entering', s.dataset.ppState === id));
      tabs.forEach((t) => {
        const on = t.dataset.ppTab === id;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      steps.forEach((s) => s.classList.toggle('is-active', s.dataset.step === id));
      // The analytics plan (16) would push process_step_view here, once per step per page view.
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t.dataset.ppTab));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        show(tabs[(i + d + tabs.length) % tabs.length].dataset.ppTab, { focus: true });
      });
    });
    // Scroll follows reading (no hijacking): the step whose top crosses 45% of the viewport becomes active.
    if ('IntersectionObserver' in window && window.matchMedia('(min-width: 1024px)').matches) {
      panel.dataset.active = '';
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) show(e.target.dataset.step); });
      }, { rootMargin: '-45% 0px -54% 0px' });
      steps.forEach((s) => io.observe(s));
      show('review');
    }
  }
  // Review bar: replay the hero artwork.
  document.querySelector('[data-replay]')?.addEventListener('click', () => {
    document.querySelector('.ic-art')?.dispatchEvent(new CustomEvent('artwork:restart'));
  });
})();

// Evidence carousels: arrow states, scroll progress and the language filter (planned for process.js / site.js).
(() => {
  document.querySelectorAll('[data-car]').forEach((car) => {
    const track = car.querySelector('[data-carousel-track]');
    const bar = car.querySelector('[data-car-bar]');
    const prev = car.querySelector('[data-carousel-prev]');
    const next = car.querySelector('[data-carousel-next]');
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? track.clientWidth / track.scrollWidth : 1;
      if (bar) { bar.style.width = `${Math.max(ratio * 100, 8)}%`; bar.style.marginLeft = `${max > 0 ? (track.scrollLeft / max) * (100 - Math.max(ratio * 100, 8)) : 0}%`; }
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max - 2;
    };
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d && e.target === track) { e.preventDefault(); track.scrollBy({ left: d * track.clientWidth * 0.9, behavior: 'smooth' }); }
    });
    new ResizeObserver(update).observe(track);
    car.querySelectorAll('[data-filter]').forEach((btn, _, all) => btn.addEventListener('click', () => {
      all.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      track.querySelectorAll('[data-lang]').forEach((li) => { li.hidden = btn.dataset.filter !== 'all' && li.dataset.lang !== btn.dataset.filter; });
      track.scrollTo({ left: 0 });
      update();
    }));
    update();
  });
})();

// Video posters: show the YouTube thumbnail only once it has loaded (the branded poster stays if it is blocked).
document.querySelectorAll('.hiw-vid-player img').forEach((img) => {
  const show = () => { if (img.naturalWidth > 0) img.classList.add('is-loaded'); };
  if (img.complete) show(); else img.addEventListener('load', show);
});
