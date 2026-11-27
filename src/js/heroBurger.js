// Hero: burger real do FatBoy (foto recortada) com transições.
// Entrada cinematográfica, flutuação, inclinação com o mouse, troca automática entre burgers da casa
// e controle manual pelos indicadores. Pausa fora da tela e respeita "reduzir movimento".
import { gsap } from 'gsap';
import { categories } from '../data/menu.js';

// Burgers exibidos no hero (nome igual ao do cardápio -> preço vem de menu.js)
const HERO_BURGERS = [
  { name: 'Fat Bacon', img: 'hero-fat-bacon' },
  { name: 'Fat Burger', img: 'hero-fat-burger' },
  { name: 'Fat Cadillac', img: 'hero-fat-cadillac' },
  { name: 'Fat Costela', img: 'hero-fat-costela' },
  { name: 'Fat Gorgonzola', img: 'hero-fat-gorgonzola' },
];
const INTERVAL = 4.8; // segundos por burger

export function createHeroBurger({ reduced = false, mobile = false } = {}) {
  const root = document.querySelector('[data-hero-burger]');
  const box = root.querySelector('[data-hb-slides]');
  const tilt = root.querySelector('.hb-tilt');
  const move = root.querySelector('.hb-move');
  const glow = root.querySelector('.hb-glow');
  const shadow = root.querySelector('.hb-shadow');
  const nameEl = document.querySelector('[data-hb-name]');
  const priceEl = document.querySelector('[data-hb-price]');
  const idxEl = document.querySelector('[data-hb-index]');
  const dotsEl = document.querySelector('[data-hb-dots]');
  document.querySelector('[data-hb-total]').textContent = String(HERO_BURGERS.length).padStart(2, '0');

  const menuBurgers = categories.find((c) => c.id === 'burgers').items;
  const data = HERO_BURGERS.map((b) => ({ ...menuBurgers.find((m) => m.name === b.name), ...b }));

  // cria os demais slides (o primeiro já vem no HTML para carregar rápido)
  const first = box.querySelector('.hb-slide');
  data.slice(1).forEach((b) => {
    const im = document.createElement('img');
    im.className = 'hb-slide';
    im.src = `/img/${b.img}.webp`;
    im.srcset = `/img/${b.img}-sm.webp 640w, /img/${b.img}.webp 1100w`;
    im.sizes = first.sizes;
    im.alt = `${b.name}: ${b.desc}`;
    im.loading = 'lazy';
    im.decoding = 'async';
    im.width = 1100;
    im.height = 837;
    box.append(im);
  });
  const slides = [...box.querySelectorAll('.hb-slide')];
  slides.forEach((s, i) => gsap.set(s, { opacity: i === 0 ? 1 : 0 }));

  dotsEl.innerHTML = data
    .map((b, i) => `<button class="hb-dot" type="button" role="tab" aria-label="${b.name}" aria-selected="${i === 0}"><i></i></button>`)
    .join('');
  const dots = [...dotsEl.children];

  let current = 0;
  let busy = false;
  let timer = null;
  let progress = null;
  let visible = true;

  function setCaption(i, animate) {
    const b = data[i];
    idxEl.textContent = String(i + 1).padStart(2, '0');
    dots.forEach((d, k) => d.setAttribute('aria-selected', String(k === i)));
    if (!animate || reduced) {
      nameEl.textContent = b.name;
      priceEl.textContent = b.price;
      return;
    }
    gsap.timeline()
      .to([nameEl, priceEl], { yPercent: -110, duration: 0.35, ease: 'power3.in', stagger: 0.04 })
      .add(() => { nameEl.textContent = b.name; priceEl.textContent = b.price; })
      .fromTo([nameEl, priceEl], { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05 });
  }

  function runProgress() {
    progress?.kill();
    dots.forEach((d) => gsap.set(d.querySelector('i'), { scaleX: 0 }));
    if (reduced) return;
    progress = gsap.to(dots[current].querySelector('i'), { scaleX: 1, duration: INTERVAL, ease: 'none' });
    if (!visible) progress.pause();
  }

  function schedule() {
    timer?.kill();
    if (reduced) return;
    timer = gsap.delayedCall(INTERVAL, () => go(current + 1));
    if (!visible) timer.pause();
  }

  // Transição: o burger atual gira e afunda na fumaça; o próximo cai girando e assenta.
  function go(next) {
    next = (next + slides.length) % slides.length;
    if (next === current || busy) return;
    const out = slides[current];
    const inn = slides[next];
    const dir = next > current || (current === slides.length - 1 && next === 0) ? 1 : -1;
    current = next;
    setCaption(next, true);
    if (reduced) {
      slides.forEach((s) => gsap.set(s, { opacity: s === inn ? 1 : 0 }));
      return;
    }
    busy = true;
    const blur = mobile ? 0 : 1;
    gsap.timeline({ onComplete: () => { busy = false; } })
      .to(out, {
        xPercent: -38 * dir, yPercent: 10, rotation: -16 * dir, scale: 0.62, opacity: 0,
        filter: blur ? 'blur(10px) drop-shadow(0 30px 40px rgba(0,0,0,.55))' : 'none',
        duration: 0.7, ease: 'power3.in',
      }, 0)
      .to(glow, { scale: 1.35, opacity: 1, duration: 0.45, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.1)
      .to(shadow, { scaleX: 0.5, opacity: 0.3, duration: 0.5, ease: 'power2.in', yoyo: true, repeat: 1 }, 0.1)
      .fromTo(inn, {
        xPercent: 42 * dir, yPercent: -24, rotation: 20 * dir, scale: 1.28, opacity: 0,
        filter: blur ? 'blur(12px) drop-shadow(0 30px 40px rgba(0,0,0,.55))' : 'none',
      }, {
        xPercent: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1,
        filter: blur ? 'blur(0px) drop-shadow(0 30px 40px rgba(0,0,0,.55))' : 'none',
        duration: 1.15, ease: 'expo.out', clearProps: 'filter',
      }, 0.42)
      .set(out, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, clearProps: 'filter' });
    runProgress();
    schedule();
  }

  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  // Flutuação contínua
  if (!reduced) {
    gsap.to(box, { y: mobile ? -8 : -16, rotation: 1.4, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to(shadow, { scaleX: 0.86, opacity: 0.7, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }

  // Inclinação com o mouse (desktop)
  if (!reduced && !mobile && matchMedia('(pointer: fine)').matches) {
    gsap.set(tilt, { transformPerspective: 1100 });
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3' });
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3' });
    const tx = gsap.quickTo(tilt, 'x', { duration: 1.1, ease: 'power3' });
    const gx = gsap.quickTo(glow, 'x', { duration: 1.4, ease: 'power3' });
    const gy = gsap.quickTo(glow, 'y', { duration: 1.4, ease: 'power3' });
    addEventListener('pointermove', (e) => {
      if (!visible) return;
      const mx = (e.clientX / innerWidth) * 2 - 1;
      const my = (e.clientY / innerHeight) * 2 - 1;
      ry(mx * 12);
      rx(-my * 9);
      tx(mx * 18);
      gx(-mx * 40);
      gy(-my * 30);
    }, { passive: true });
  }

  // Pausa quando o hero sai da tela ou a aba fica oculta
  const setVisible = (v) => {
    visible = v;
    [timer, progress].forEach((t) => t && (v ? t.resume() : t.pause()));
  };
  new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden)).observe(root.closest('.hero'));
  document.addEventListener('visibilitychange', () => setVisible(!document.hidden));

  setCaption(0, false);

  return {
    element: move,
    /** Promessa resolvida quando a primeira foto está pronta. */
    ready: first.decode ? first.decode().catch(() => {}) : Promise.resolve(),
    playIntro() {
      if (reduced) return;
      gsap.timeline()
        .from(move, { yPercent: -70, rotation: -22, scale: 0.55, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0.1)
        .from(shadow, { scaleX: 0.2, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0.3)
        .from(glow, { scale: 0.4, opacity: 0, duration: 2, ease: 'expo.out' }, 0)
        .from('.hb-caption > *', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.07 }, 0.7);
      runProgress();
      schedule();
    },
  };
}
