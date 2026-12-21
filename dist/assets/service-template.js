// Master Service Template — motion trigger (docs/service-experience/).
// The process scenes play once, the first time they are seen. Until then they wait on their first
// frame; without JavaScript (or with reduced motion) they simply show their final composition.
(() => {
  const groups = document.querySelectorAll('[data-st-motion]');
  if (!groups.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.documentElement.hasAttribute('data-motion-off') || /[?&]motion=off(&|$)/.test(location.search)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.removeAttribute('data-st-wait');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25 });
  groups.forEach((group) => {
    const box = group.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return; // already on screen: play now
    group.setAttribute('data-st-wait', '');
    observer.observe(group);
  });
})();
