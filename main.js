document.documentElement.classList.add('js');
document.getElementById('year')?.replaceChildren(String(new Date().getFullYear()));
const btn = document.getElementById('menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
btn?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav?.classList.contains('open')) { setMenu(false); btn.focus(); } });

const spy = new IntersectionObserver(entries => entries.forEach(({isIntersecting, target}) => {
  if (!isIntersecting) return;
  nav.querySelectorAll('a').forEach(a => a.hash === '#' + target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}), {rootMargin: '-45% 0px -54% 0px'});
document.querySelectorAll('main section').forEach(s => spy.observe(s));

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const revealItems = document.querySelectorAll('.split h2, .split div, .section-heading, .project-copy, .project-visual, .note-section > *, .contact > *');
  const revealObserver = new IntersectionObserver(entries => entries.forEach(({isIntersecting, target}) => {
    if (!isIntersecting) return;
    target.classList.add('is-visible');
    revealObserver.unobserve(target);
  }), {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});
  revealItems.forEach(item => {
    item.classList.add('reveal');
    revealObserver.observe(item);
  });
}

if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const h1 = document.querySelector('h1');
  if (h1) {
    h1.setAttribute('aria-label', 'Aayush Maurya');
    h1.querySelectorAll('.name').forEach(n => n.replaceChildren(...[...n.textContent].map(c => {
      const i = document.createElement('i'); i.textContent = c; i.ariaHidden = 'true';
      i.onpointerenter = () => i.style.fontWeight = 200;
      i.onpointerleave = () => i.style.fontWeight = '';
      return i;
    })));
  }
}
