import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { iniciarRelieve } from './relieve';
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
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

// Títulos: revelado por líneas con una banda de color que barre el texto (medido en Prime:
// 1,3 s por línea, 0,27 s entre líneas, banda del 25 %, curva .43,.195,.02,1).
const curva = CustomEase.create('lineas', '.43,.195,.02,1');
const marcarListos = () => document.querySelectorAll('[data-lineas]').forEach((e) => e.classList.add('sl-ok'));
function revelarLineas(el: HTMLElement) {
  const DUR = 1.3, ESC = 0.27, BANDA = 25;
  let lineas: { dentro: HTMLElement; banda: HTMLElement }[] = [], t = 0, activo = false;
  const dibujar = (tt: number) => lineas.forEach((l, i) => {
    const g = curva(Math.min(1, Math.max(0, (tt - i * ESC) / DUR)));
    const h = Math.min(100, g * (100 + BANDA)), k = Math.max(0, g * (100 + BANDA) - BANDA);
    l.dentro.style.clipPath = `inset(0% ${100 - k}% ${-10 * g}% 0%)`;
    l.banda.style.clipPath = `inset(0% ${100 - h}% 0% ${k}%)`;
  });
  SplitText.create(el, {
    type: 'lines', linesClass: 'sl-linea', autoSplit: true, aria: 'none',
    onSplit(self) {
      lineas = self.lines.map((ln) => {
        const dentro = document.createElement('span'); dentro.className = 'sl-dentro';
        while (ln.firstChild) dentro.appendChild(ln.firstChild);
        const banda = document.createElement('span'); banda.className = 'sl-banda'; banda.setAttribute('aria-hidden', 'true');
        ln.append(dentro, banda);
        return { dentro, banda };
      });
      dibujar(t); el.classList.add('sl-ok');
    },
  });
  const arrancar = () => {
    if (activo) return; activo = true;
    const total = DUR + (lineas.length - 1) * ESC, o = { v: 0 };
    gsap.to(o, { v: total, duration: total, ease: 'none', onUpdate: () => { t = o.v; dibujar(t); }, onComplete: () => { t = 99; dibujar(t); } });
  };
  return arrancar;
}

if (!reducir) {
  document.fonts.ready.then(() => {
    document.querySelectorAll<HTMLElement>('[data-lineas]').forEach((el) => {
      const go = revelarLineas(el);
      if (el.tagName === 'H1') setTimeout(go, 150);
      else ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: go });
    });
  });
  setTimeout(marcarListos, 4000);
  gsap.utils.toArray<HTMLElement>('[data-entrada]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
}

// Foto del proyecto destacado: desplazamiento lento respecto al scroll (en Prime la imagen es 10 % mayor que su caja)
if (!reducir) {
  document.querySelectorAll<HTMLElement>('.destacado .medio img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.closest('.destacado')!, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// Portada: presentación de imágenes con fundido; se pausa con el cursor, con el foco y con el botón; sin autoplay si se reduce el movimiento
document.querySelectorAll<HTMLElement>('[data-slider]').forEach((raiz) => {
  const sl = [...raiz.querySelectorAll<HTMLElement>('[data-slide]')], ctrl = raiz.querySelector<HTMLElement>('.ctrl');
  if (sl.length < 2 || !ctrl) return;
  const pts = [...raiz.querySelectorAll<HTMLButtonElement>('[data-ir]')], cuenta = raiz.querySelector<HTMLElement>('[data-cuenta]')!;
  const etq = ['Minería', 'Infraestructura', 'Concesiones', 'Edificaciones'];
  let i = 0, timer = 0, manual = false;
  const DUR = 6500;
  const ir = (n: number) => {
    i = (n + sl.length) % sl.length;
    sl.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
    pts.forEach((p, k) => { p.classList.toggle('hecho', k < i); p.classList.remove('on'); void p.offsetWidth; p.classList.toggle('on', k === i); });
    cuenta.textContent = pts[i].getAttribute('aria-label')!.split(': ')[1] ?? etq[i];
    programar();
  };
  const programar = () => { clearTimeout(timer); if (reducir || manual) return; timer = window.setTimeout(() => ir(i + 1), DUR); };
  pts.forEach((p, k) => p.addEventListener('click', () => ir(k)));
  const pausar = (v: boolean) => { manual = v; ctrl.classList.toggle('pausado', v); if (v) clearTimeout(timer); else programar(); };
  raiz.querySelector('[data-pausa]')!.addEventListener('click', () => pausar(!manual));
  if (!reducir) { ir(0); }
  else { pts.forEach((p) => p.classList.remove('on')); ctrl.classList.add('pausado'); manual = true; }
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else if (!manual) { ir(i); } });
});
