import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { iniciarRelieve } from './relieve';
gsap.registerPlugin(ScrollTrigger);
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
iniciarRelieve(reducir);

// Menú móvil
const b = document.querySelector<HTMLButtonElement>('.nav__burger'), m = document.getElementById('menu-movil');
b?.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); m!.hidden = o; });
m?.addEventListener('click', (e) => { if ((e.target as HTMLElement).tagName === 'A') { m.hidden = true; b?.setAttribute('aria-expanded', 'false'); } });

// Carrusel de líneas de negocio: flechas que desplazan una tarjeta
document.querySelectorAll<HTMLElement>('[data-carrusel]').forEach((pista) => {
  const sec = pista.closest('section')!, prev = sec.querySelector<HTMLButtonElement>('[data-prev]')!, next = sec.querySelector<HTMLButtonElement>('[data-next]')!;
  const paso = () => (pista.firstElementChild as HTMLElement).getBoundingClientRect().width;
  const estado = () => { prev.disabled = pista.scrollLeft < 4; next.disabled = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4; };
  prev.addEventListener('click', () => pista.scrollBy({ left: -paso(), behavior: 'smooth' }));
  next.addEventListener('click', () => pista.scrollBy({ left: paso(), behavior: 'smooth' }));
  pista.addEventListener('scroll', estado, { passive: true }); addEventListener('resize', estado); estado();
});

// Entradas por scroll (una sola familia, sin efectos distintos por sección)
if (!reducir) {
  gsap.utils.toArray<HTMLElement>('[data-entrada]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  gsap.from('[data-titulo]', { yPercent: 18, autoAlpha: 0, duration: 1.3, ease: 'power3.out', delay: .25 });
}
