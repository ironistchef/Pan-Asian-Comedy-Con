/* Pan Asian Comedy Con: small page behaviours (all content comes from the CMS). */

/* ---- carousels ---- */
document.querySelectorAll('.carousel-wrap').forEach(wrap => {
  const track = wrap.querySelector('[data-carousel]');
  const counter = wrap.querySelector('[data-counter]');
  if (!track || !track.firstElementChild) return;
  const pad = n => String(n).padStart(2, '0');
  const count = () => track.children.length;
  const width = () => track.firstElementChild.getBoundingClientRect().width + 20;
  const current = () => Math.round(track.scrollLeft / width());
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(i, count() - 1)) * width(), behavior: 'smooth' });
  const next = wrap.querySelector('[data-next]'), prev = wrap.querySelector('[data-prev]');
  if (next) next.addEventListener('click', () => go(current() + 1));
  if (prev) prev.addEventListener('click', () => go(current() - 1));
  if (counter) track.addEventListener('scroll', () => {
    counter.textContent = `${pad(current() + 1)} / ${pad(count())}`;
  }, { passive: true });
});

/* ---- mobile nav toggle ---- */
(() => {
  const nav = document.querySelector('.nav');
  const btn = document.querySelector('.nav-toggle');
  if (!nav || !btn) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));
})();
