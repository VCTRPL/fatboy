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
  const lift = document.createElement('div');
  lift.className = 'hb-lift';
  const spin = document.createElement('div');
  spin.className = 'hb-spin';
  box.querySelectorAll('.hb-slide').forEach((sl) => spin.append(sl));
  lift.append(spin);
  box.append(lift);
  gsap.set(spin, { transformPerspective: mobile ? 900 : 1300 });
  const slides = [...spin.querySelectorAll('.hb-slide')];
  slides.forEach((s, i) => gsap.set(s, { opacity: i === 0 ? 1 : 0 }));

  dotsEl.innerHTML = data
    .map((b, i) => `<button class="hb-dot" type="button" aria-label="Ver ${b.name}" aria-current="${i === 0}"><i></i></button>`)
    .join('');
  const dots = [...dotsEl.children];

  let current = 0;
  let busy = false;
  let timer = null;
  let progress = null;
  let visible = true;
  let paused = false; // pausado pelo botão
  let held = false; // pausado temporariamente (mouse/foco sobre o burger)
  const pauseBtn = document.querySelector('[data-hb-pause]');

  function setCaption(i, animate) {
    const b = data[i];
    idxEl.textContent = String(i + 1).padStart(2, '0');
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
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

  const running = () => visible && !paused && !held;
  function sync() {
    [timer, progress].forEach((t) => t && (running() ? t.resume() : t.pause()));
  }

  function runProgress() {
    progress?.kill();
    dots.forEach((d) => gsap.set(d.querySelector('i'), { scaleX: 0 }));
    if (reduced || paused) return;
    progress = gsap.to(dots[current].querySelector('i'), { scaleX: 1, duration: INTERVAL, ease: 'none' });
    sync();
  }

  function schedule() {
    timer?.kill();
    if (reduced || paused) return;
    timer = gsap.delayedCall(INTERVAL, () => go(current + 1));
    sync();
  }

  // WCAG 2.2.2: a troca automática pode ser pausada
  if (reduced) pauseBtn?.remove();
  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Continuar troca automática de burgers' : 'Pausar troca automática de burgers');
    if (paused) { timer?.kill(); progress?.kill(); dots.forEach((d) => gsap.set(d.querySelector('i'), { scaleX: 0 })); }
    else { runProgress(); schedule(); }
  });

  // Transição "giro e transformação": o burger gira no próprio eixo como uma moeda.
  // No instante em que fica de perfil (90°) a foto vira o próximo burger, com faíscas e
  const T1 = mobile ? 0.26 : 0.3;
  const T2 = T1 * 4.5;

  function swapTo(inn) {
    slides.forEach((s) => gsap.set(s, { opacity: s === inn ? 1 : 0 }));
  }

  function sparks() {
    const fx = document.querySelector('.hero .ember-canvas')?._fx;
    if (!fx?.burst) return;
    const c = fx.canvas.getBoundingClientRect();
    const r = spin.getBoundingClientRect();
    fx.burst(r.left - c.left + r.width / 2, r.top - c.top + r.height * 0.55, r.width, mobile ? 18 : 34);
  }

  function go(next) {
    next = (next + slides.length) % slides.length;
    if (next === current || busy) return;
    const inn = slides[next];
    const dir = next > current || (current === slides.length - 1 && next === 0) ? 1 : -1;
    current = next;
    setCaption(next, true);
    if (reduced) { swapTo(inn); return; }
    busy = true;
    const out = slides.find((s) => s !== inn && gsap.getProperty(s, 'opacity') > 0);
    const D = mobile ? 0.75 : 0.95;
    const tl = gsap.timeline({ onComplete: () => { busy = false; slides.forEach((s) => s !== inn && gsap.set(s, { opacity: 0, xPercent: 0, rotation: 0 })); } });
    // o atual sai para a esquerda e o próximo chega pela direita
    if (out) tl.to(out, { xPercent: -130 * dir, rotation: -8 * dir, opacity: 0, duration: D * 0.8, ease: 'power3.in' }, 0);
    tl.fromTo(inn, { xPercent: 130 * dir, rotation: 8 * dir, opacity: 0 },
        { xPercent: 0, rotation: 0, opacity: 1, duration: D, ease: 'power3.out' }, D * 0.45)
      .add(sparks, D * 0.9)
      .to(shadow, { scaleX: 0.55, opacity: 0.35, duration: D * 0.6, ease: 'power2.out' }, 0)
      .to(shadow, { scaleX: 1, opacity: 0.75, duration: D * 0.8, ease: 'back.out(2)' }, D * 0.7)
      .to(glow, { scale: 1.3, opacity: 1, duration: 0.25, ease: 'power2.out' }, D * 0.8)
      .to(glow, { scale: 1, opacity: 0.9, duration: 0.8, ease: 'power2.inOut' }, D * 1.05);
    runProgress();
    schedule();
  }

  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  lift.setAttribute('role', 'button');
  lift.setAttribute('tabindex', '0');
  lift.setAttribute('aria-label', 'Girar para o próximo burger');
  lift.addEventListener('click', () => go(current + 1));
  lift.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(current + 1); } });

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
  const setVisible = (v) => { visible = v; sync(); };
  // pausa enquanto o usuário interage com o burger ou com a legenda
  const hold = (v) => { held = v; sync(); };
  [lift, document.querySelector('.hb-caption')].forEach((el) => {
    el?.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold(true));
    el?.addEventListener('pointerleave', () => hold(false));
    el?.addEventListener('focusin', () => hold(true));
    el?.addEventListener('focusout', () => hold(false));
  });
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
