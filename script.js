(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js-scroll');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-active', entry.isIntersecting));
  }, { rootMargin: '-20% 0px -35% 0px', threshold: 0 });
  document.querySelectorAll('.scroll-accent').forEach(element => observer.observe(element));
})();
