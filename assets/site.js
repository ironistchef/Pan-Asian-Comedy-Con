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

/* ---- design direction preview: keep ?look=... on internal links ---- */
(() => {
  const look = document.documentElement.dataset.look;
  const q = new URLSearchParams(location.search).get('look');
  document.querySelectorAll('[data-look-link]').forEach(a => {
    if (a.dataset.lookLink === look) a.setAttribute('aria-current', 'true');
  });
  if (!q) return;
  document.querySelectorAll('a[href]').forEach(a => {
    if (a.hasAttribute('data-look-link')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.hash && u.pathname === location.pathname) return;
    u.searchParams.set('look', q);
    a.href = u.toString();
  });
})();

/* ---- gallery viewer ---- */
(() => {
  const links = [...document.querySelectorAll('[data-lightbox]')];
  if (!links.length) return;
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-btn lb-prev" aria-label="Previous">←</button><button class="lb-btn lb-next" aria-label="Next">→</button>' +
    '<button class="lb-btn lb-close" aria-label="Close">×</button>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), cap = box.querySelector('figcaption');
  let at = 0;
  const show = i => {
    at = (i + links.length) % links.length;
    img.src = links[at].href;
    img.alt = links[at].querySelector('img')?.alt || '';
    cap.textContent = links[at].dataset.caption || '';
  };
  links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); show(i); box.showModal(); }));
  box.querySelector('.lb-prev').addEventListener('click', () => show(at - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(at + 1));
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();

// Direction 1 poster: on scroll the two bands and the mark drift at different speeds (parallax).
(() => {
  const poster = document.querySelector('.punk-poster');
  if (!poster || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layers = [['.pp-par-a', -0.05], ['.pp-par-b', 0.035], ['.pp-par-m', -0.02]]
    .map(([sel, k]) => [poster.querySelector(sel), k]).filter(([el]) => el);
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = Math.min(window.scrollY, poster.getBoundingClientRect().height + window.scrollY);
    for (const [el, k] of layers) el.style.transform = `translate(${(y * k * 0.6).toFixed(1)}px, ${(y * k).toFixed(1)}px)`;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
