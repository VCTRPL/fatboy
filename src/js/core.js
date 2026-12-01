import '@fontsource/big-shoulders-display/latin-700';
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/big-shoulders-display/latin-900';
import '@fontsource-variable/manrope';
import '@fontsource/rye/latin-400';
import '../styles/main.css';
import '../styles/units.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { hydrateIcons } from './icons.js';
import { initAtmosphere } from './atmosphere.js';
import { allStatus } from '../data/units.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = matchMedia('(pointer: coarse)').matches;
export const isDesktop = () => matchMedia('(min-width: 1000px)').matches;
export { gsap, ScrollTrigger };

export let lenis = null;
const HEADER_H = 76;

/* ---------------- Scroll suave ---------------- */
function initScroll() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, smoothWheel: true, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target, immediate = false) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const offset = -HEADER_H + 1;
  if (lenis) lenis.scrollTo(el, { offset, immediate, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: immediate || reduced ? 'auto' : 'smooth' });
}

/* ---------------- Header ---------------- */
function initHeader() {
  const header = document.querySelector('.site-header');
  const dock = document.querySelector('.dock');
  if (!header) return;
  let lastY = scrollY;
  const page = document.body.dataset.page;
  header.querySelectorAll('[data-nav]').forEach((a) => a.dataset.nav === page && a.setAttribute('aria-current', 'page'));
  document.documentElement.classList.add('header-visible');
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const hide = y > 320 && y > lastY && !document.documentElement.classList.contains('menu-open');
    if (Math.abs(y - lastY) > 4) {
      header.classList.toggle('is-hidden', hide);
      document.documentElement.classList.toggle('header-visible', !hide);
    }
    dock?.classList.toggle('is-visible', y > innerHeight * 0.7);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------------- Menu mobile ---------------- */
function initMobileMenu() {
  const btn = document.querySelector('.menu-toggle');
  const panel = document.getElementById('menu-mobile');
  if (!btn || !panel) return;
  const html = document.documentElement;
  const set = (open) => {
    html.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.lbl').textContent = open ? 'Fechar' : 'Menu';
    panel.setAttribute('aria-hidden', String(!open));
    if ('inert' in panel) panel.inert = !open;
    open ? lenis?.stop() : lenis?.start();
    if (open) document.querySelector('.site-header')?.classList.remove('is-hidden');
  };
  if ('inert' in panel) panel.inert = true;
  btn.addEventListener('click', () => set(!html.classList.contains('menu-open')));
  panel.addEventListener('click', (e) => e.target.closest('a') && set(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && html.classList.contains('menu-open') && set(false));
}

/* ---------------- Transições entre páginas e âncoras ---------------- */
function initTransitions() {
  const curtain = document.querySelector('.curtain');
  const reveal = () => {
    if (!curtain) return;
    curtain.classList.remove('is-in');
    if (reduced) { curtain.style.display = 'none'; return; }
    curtain.classList.add('is-out');
  };
  // home espera o loader; demais páginas revelam imediatamente
  if (document.body.dataset.page !== 'home') requestAnimationFrame(reveal);
  addEventListener('pageshow', (e) => e.persisted && reveal());

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    const samePage = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '');
    if (samePage && url.hash) {
      const el = document.querySelector(url.hash);
      if (el) {
        e.preventDefault();
        history.pushState(null, '', url.hash);
        scrollToTarget(el);
        dispatchEvent(new CustomEvent('fatboy:hash', { detail: url.hash }));
      }
      return;
    }
    if (samePage && !url.hash) { e.preventDefault(); scrollToTarget(document.body); return; }
    if (reduced || !curtain) return;
    e.preventDefault();
    curtain.classList.remove('is-out');
    curtain.classList.add('is-in');
    setTimeout(() => (location.href = url.href), 650);
  });
  return reveal;
}

/* ---------------- Texto dividido (títulos) ---------------- */
export function splitWords(el) {
  if (el.dataset.splitDone) return el.querySelectorAll('.split-line > span');
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          outer.className = 'split-line';
          const inner = document.createElement('span');
          inner.textContent = part;
          outer.append(inner);
          frag.append(outer);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return el.querySelectorAll('.split-line > span');
}

/* ---------------- Revelações ---------------- */
export function initReveals(root = document) {
  if (reduced) return;
  root.querySelectorAll('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.set(el.querySelectorAll('.split-line'), { display: 'inline-block', verticalAlign: 'top' });
    gsap.from(words, {
      yPercent: 115, rotate: 4, duration: 1.1, ease: 'expo.out', stagger: 0.045,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  ScrollTrigger.batch(root.querySelectorAll('[data-reveal]'), {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });
  // parallax suave no contêiner (a foto interna fica livre para a revelação)
  root.querySelectorAll('[data-parallax]').forEach((el) => {
    gsap.fromTo(el, { yPercent: 6 }, {
      yPercent: -6, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  root.querySelectorAll('[data-parallax-bg]').forEach((bg) => {
    gsap.fromTo(bg, { yPercent: -8 }, {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: bg.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/* ---------------- Revelação de imagens ---------------- */
const RI_SELECTOR = '[data-ri], .unit__media, .burger-card__img, .dish__img, .shop-tile, .event-card__media, .about__media figure, .chapter__media, .hl-card, .shop-item .shop-tile';
let riObserver = null;

/** Prepara imagens para a revelação (cortinas + assentamento). Pode ser chamada de novo após renderizar conteúdo. */
export function initImageReveal(root = document) {
  const els = [...root.querySelectorAll(RI_SELECTOR)].filter((el) => !el.classList.contains('ri'));
  els.forEach((el) => el.classList.add('ri'));
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in', 'is-done'));
    return;
  }
  riObserver ||= new IntersectionObserver((entries) => {
    const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    entering
      .sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return ra.top - rb.top || ra.left - rb.left; })
      .forEach((el, i) => {
        el.style.setProperty('--d', Math.min(i * 0.09, 0.45) + 's');
        el.classList.add('is-in');
        riObserver.unobserve(el);
        setTimeout(() => el.classList.add('is-done'), 2300 + i * 90);
      });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  els.forEach((el) => riObserver.observe(el));
}

/* ---------------- Botões magnéticos ---------------- */
function initMagnetic() {
  if (isTouch || reduced) return;
  document.addEventListener('pointermove', (e) => {
    const b = e.target.closest?.('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
  }, { passive: true });
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.22);
      yTo((e.clientY - r.top - r.height / 2) * 0.3);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------------- Status aberto/fechado ---------------- */
export function updateOpenStatus() {
  const st = allStatus();
  document.querySelectorAll('[data-open-label]').forEach((el) => (el.textContent = st.label));
  document.querySelectorAll('[data-open-dot]').forEach((el) => el.classList.toggle('is-open', st.open));
  return st;
}

/* ---------------- Imagens com fade ---------------- */
export function fadeImages(root = document) {
  root.querySelectorAll('img[data-fade]').forEach((img) => {
    const done = () => img.classList.add('is-loaded');
    img.complete && img.naturalWidth ? done() : img.addEventListener('load', done, { once: true });
    img.addEventListener('error', () => img.classList.add('is-loaded'), { once: true });
  });
}

export function initCore() {
  hydrateIcons();
  initScroll();
  initHeader();
  initMobileMenu();
  const revealPage = initTransitions();
  initMagnetic();
  initAtmosphere();
  updateOpenStatus();
  setInterval(() => { updateOpenStatus(); dispatchEvent(new Event('fatboy:tick')); }, 60_000);
  // fontes carregadas alteram métricas: recalcula gatilhos
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  return { revealPage };
}
