import { initCore, initReveals, gsap, ScrollTrigger, reduced, isTouch, splitWords } from '../core.js';
import { categories, itemsOf, lojinha, img } from '../../data/menu.js';
import { events, isPast } from '../../data/events.js';
import { site, fmtTime } from '../../data/site.js';
import { icon } from '../icons.js';

const mobile = matchMedia('(max-width: 767px)').matches;
const { revealPage } = initCore();

const esc = (s = '') => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ======================= Conteúdo dinâmico (dados) ======================= */
function renderBurgers() {
  const rail = document.querySelector('[data-burgers-rail]');
  const burgers = categories.find((c) => c.id === 'burgers').items;
  rail.innerHTML = burgers
    .map(
      (b, i) => `
      <a class="burger-card" href="/cardapio.html#burgers" data-tilt aria-label="${esc(b.name)}, ${esc(b.price)}">
        <div class="burger-card__img"><img src="${img(b.img, 'sm')}" srcset="${img(b.img, 'sm')} 720w, ${img(b.img)} 1400w" sizes="(max-width: 700px) 80vw, 400px" alt="${esc(b.name)}: ${esc(b.desc)}" loading="${i < 3 ? 'eager' : 'lazy'}" width="720" height="900" /></div>
        <span class="price-tag">${esc(b.price)}</span>
        <div class="burger-card__body">
          <h3 class="display h4">${esc(b.name)}</h3>
          <p>${esc(b.desc)}</p>
        </div>
      </a>`,
    )
    .join('');
}

function renderMenuIndex() {
  const list = document.querySelector('[data-menu-index]');
  const preview = document.querySelector('.menu-index__preview');
  const entries = [...categories, { id: 'lojinha', title: 'Lojinha', icon: 'shop', cover: lojinha.cover, items: lojinha.items }];
  list.innerHTML = entries
    .map((c, i) => {
      const n = itemsOf(c).length + (c.list ? c.list.rows.length : 0);
      return `<li data-reveal><a href="/cardapio.html#${c.id}" data-cover="${c.cover || ''}">
        <span class="menu-index__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="menu-index__name">${esc(c.title)}</span>
        <span class="menu-index__meta"><span>${n} ${n === 1 ? 'item' : 'itens'}</span>${icon(c.icon)}</span>
      </a></li>`;
    })
    .join('');
  preview.innerHTML = entries.filter((c) => c.cover).map((c) => `<img src="${img(c.cover, 'sm')}" alt="" data-for="${c.cover}" loading="lazy" />`).join('');

  if (isTouch) return;
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0, on = false;
  const loop = () => {
    cx += (x - cx) * 0.14;
    cy += (y - cy) * 0.14;
    preview.style.left = cx + 'px';
    preview.style.top = cy + 'px';
    if (on || Math.abs(x - cx) > 0.5) raf = requestAnimationFrame(loop); else raf = 0;
  };
  list.addEventListener('pointermove', (e) => { x = e.clientX + 170; y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
  list.querySelectorAll('a').forEach((a) => {
    a.addEventListener('pointerenter', (e) => {
      if (!a.dataset.cover) { preview.classList.remove('is-on'); return; }
      if (!on) { cx = x = e.clientX + 170; cy = y = e.clientY; }
      on = true;
      preview.classList.add('is-on');
      preview.querySelectorAll('img').forEach((im) => im.classList.toggle('is-active', im.dataset.for === a.dataset.cover));
    });
  });
  list.addEventListener('pointerleave', () => { on = false; preview.classList.remove('is-on'); });
}

function renderEvents() {
  const box = document.querySelector('[data-events]');
  const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  box.innerHTML = events
    .map((ev) => {
      const past = isPast(ev);
      const [yy, mm, dd] = ev.date.split('-');
      const cta = past ? ev.ctaPast || ev.cta : ev.cta;
      return `<article class="event-card" data-reveal>
        <div class="event-card__media">
          <img src="${ev.imageSm}" srcset="${ev.imageSm} 720w, ${ev.image} 1080w" sizes="(max-width: 700px) 100vw, 420px" alt="Cartaz: ${esc(ev.title)}" loading="lazy" />
          <div class="event-card__date"><b>${dd}</b><span>${months[+mm - 1]} ${yy}</span></div>
        </div>
        <div class="event-card__body">
          <div class="chips">${past ? '<span class="chip chip--past">Encerrado</span>' : '<span class="chip chip--live">Inscrições abertas</span>'}${ev.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
          <span class="eyebrow">${esc(ev.kicker)}</span>
          <h3 class="display h3">${esc(ev.title)}</h3>
          <p>${esc(ev.description)}</p>
          <div class="event-meta">
            <div>${icon('calendar')} ${esc(ev.weekday)}, ${dd}/${mm}/${yy} · ${esc(ev.time)}</div>
            <div>${icon('pin')} ${esc(ev.location)}</div>
          </div>
          <div><a class="btn btn--sm" href="${cta.href}" target="_blank" rel="noopener">${icon('whatsapp')} ${esc(cta.label)}</a></div>
          ${past ? '<p class="muted" style="font-size:.85rem">Novas turmas e eventos são divulgados aqui e no nosso Instagram.</p>' : ''}
        </div>
      </article>`;
    })
    .join('');

  const today = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short' }).format(new Date());
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(today);
  document.querySelector('[data-schedule]').innerHTML = site.hours
    .map((h) => `<li class="${h.day === wd ? 'is-today' : ''}"><b>${h.label}</b><span>${h.open} – ${fmtTime(h.close)}</span></li>`)
    .join('');
}

/* ======================= Mapa (carrega sob demanda) ======================= */
function lazyMap() {
  const frame = document.querySelector('.map iframe[data-src]');
  if (!frame) return;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    frame.src = frame.dataset.src;
    frame.addEventListener('load', () => frame.parentElement.querySelector('.map__load')?.remove(), { once: true });
    io.disconnect();
  }, { rootMargin: '600px' });
  io.observe(frame);
}

/* ======================= Rail de burgers ======================= */
function initRail() {
  const rail = document.querySelector('[data-burgers-rail]');
  const step = () => (rail.querySelector('.burger-card')?.offsetWidth || 300) + 24;
  document.querySelector('.rail-btn.next').addEventListener('click', () => rail.scrollBy({ left: step() * 2, behavior: 'smooth' }));
  document.querySelector('.rail-btn.prev').addEventListener('click', () => rail.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
  rail.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });
  rail.setAttribute('data-lenis-prevent-horizontal', '');

  // arrastar com o mouse (desktop)
  let down = false, sx = 0, sl = 0, moved = 0;
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    moved = Math.max(moved, Math.abs(dx));
    if (moved > 6) rail.classList.add('is-dragging');
    rail.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => { down = false; setTimeout(() => rail.classList.remove('is-dragging'), 0); });
  rail.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); moved = 0; } }, true);

  // inclinação 3D no hover
  if (isTouch || reduced) return;
  rail.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => (card.style.transform = ''));
  });
}

/* ======================= Hero ======================= */
async function initHero(loader) {
  const stage = document.querySelector('.hero__stage');
  const container = document.querySelector('.hero__canvas');
  const bar = loader?.querySelector('.loader__bar span');
  const setBar = (v) => bar && (bar.style.transform = `scaleX(${v})`);
  let hero3d = null;

  const { webglAvailable, createHero3D } = await import('../hero3d.js');
  if (webglAvailable()) {
    try {
      hero3d = await Promise.race([
        createHero3D(container, { mobile, reduced, onProgress: (v) => setBar(0.15 + v * 0.8) }),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 15000)),
      ]);
    } catch (err) {
      console.warn('Hero 3D indisponível, usando fallback.', err);
      document.documentElement.classList.add('no-webgl');
    }
  } else {
    document.documentElement.classList.add('no-webgl');
  }
  setBar(1);
  return hero3d;
}

const heroRef = { current: null };

function heroScroll() {
  if (reduced) return;
  const title = document.querySelector('.hero__title');
  const l1 = title.querySelector('.l1 > span');
  const l2 = title.querySelector('.l2 > span');
  const meta = document.querySelector('.hero__meta');
  const statement = document.querySelector('.hero__statement');
  const bgWord = document.querySelector('.hero__bg-word');
  // o hero fica fixo enquanto o burger gira e o título se abre
  const st = gsap.timeline({
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: () => '+=' + innerHeight * (mobile ? 0.8 : 1.1),
      pin: '.hero__stage',
      scrub: 0.6,
      anticipatePin: 1,
      onUpdate: (self) => heroRef.current?.setScroll(self.progress),
    },
  });
  st.fromTo(l1, { xPercent: 0, opacity: 1 }, { xPercent: -38, opacity: 0.08, ease: 'none', immediateRender: false }, 0)
    .fromTo(l2, { xPercent: 0, opacity: 1 }, { xPercent: 38, opacity: 0.08, ease: 'none', immediateRender: false }, 0)
    .fromTo(meta, { y: 0, opacity: 1 }, { y: -40, opacity: 0, ease: 'none', duration: 0.5, immediateRender: false }, 0)
    .fromTo(bgWord, { scale: 1, opacity: 1 }, { scale: 0.85, opacity: 0.4, ease: 'none', immediateRender: false }, 0)
    .fromTo(statement, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.45 }, 0.45);
}

function heroIntro(hero3d) {
  heroRef.current = hero3d;
  if (!reduced) {
    const title = document.querySelector('.hero__title');
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from([title.querySelector('.l1 > span'), title.querySelector('.l2 > span')], { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.15)
      .from(document.querySelector('.hero__meta').children, { y: 30, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.55)
      .from(document.querySelector('.hero__bg-word'), { scale: 1.2, opacity: 0, duration: 2.2 }, 0);
  }
  hero3d?.playIntro();
  if (hero3d && scrollY > 0) {
    const t = ScrollTrigger.getAll().find((x) => x.pin?.classList?.contains('hero__stage'));
    if (t) hero3d.setScroll(t.progress);
  }
}

/* ======================= Demais animações ======================= */
function initMarquee() {
  const track = document.querySelector('.marquee__track');
  if (!track) return;
  const item = track.firstElementChild;
  for (let i = 0; i < 3; i++) track.append(item.cloneNode(true));
  if (reduced) return;
  let x = 0, dir = -1, boost = 0;
  const w = () => item.offsetWidth;
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: (s) => { dir = s.direction === 1 ? -1 : 1; boost = Math.min(Math.abs(s.getVelocity()) / 220, 14); },
  });
  gsap.ticker.add((_, dt) => {
    boost *= 0.92;
    x += dir * (0.06 + boost * 0.06) * dt;
    const W = w();
    if (x <= -W) x += W;
    if (x > 0) x -= W;
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
}

function initAbout() {
  const p = document.querySelector('[data-reveal-words]');
  if (p && !reduced) {
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) frag.append(' ');
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.append(s); }
        });
        n.replaceWith(frag);
      } else walk(n);
    });
    walk(p);
    gsap.to(p.querySelectorAll('.w'), {
      opacity: 1, stagger: 0.05, ease: 'none',
      scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  }
  // contadores
  document.querySelectorAll('[data-count]').forEach((b) => {
    const end = +b.dataset.count;
    const em = b.querySelector('em').outerHTML;
    if (reduced) return;
    const o = { v: 0 };
    gsap.to(o, {
      v: end, duration: 1.8, ease: 'power3.out',
      scrollTrigger: { trigger: b, start: 'top 90%', once: true },
      onUpdate: () => (b.innerHTML = Math.round(o.v) + em),
    });
  });
}

function initBBQ() {
  const pin = document.querySelector('.bbq__pin');
  const track = document.querySelector('.bbq__track');
  const bar = document.querySelector('.bbq__progress span');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }),
      },
    });
    track.querySelectorAll('.chapter').forEach((ch) => {
      const im = ch.querySelector('.chapter__media img');
      const media = ch.querySelector('.chapter__media');
      const txt = ch.querySelector('.chapter__text');
      if (im) {
        gsap.fromTo(media, { clipPath: 'inset(12% 18% 12% 18%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
          scrollTrigger: { trigger: ch, containerAnimation: tween, start: 'left 95%', end: 'left 35%', scrub: true },
        });
        gsap.fromTo(im, { xPercent: 8, scale: 1.25 }, {
          xPercent: -8, scale: 1.1, ease: 'none',
          scrollTrigger: { trigger: ch, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      }
      if (txt) {
        gsap.from(txt.children, {
          y: 50, opacity: 0, stagger: 0.08, ease: 'power2.out',
          scrollTrigger: { trigger: ch, containerAnimation: tween, start: 'left 70%', end: 'left 30%', scrub: true },
        });
      }
    });
  });
  mm.add('(max-width: 999px) and (prefers-reduced-motion: no-preference)', () => {
    track.querySelectorAll('.chapter').forEach((ch) => {
      const media = ch.querySelector('.chapter__media');
      if (media) gsap.fromTo(media, { clipPath: 'inset(15% 10% 15% 10%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: media, start: 'top 95%', end: 'top 45%', scrub: true } });
      const txt = ch.querySelector('.chapter__text');
      if (txt) gsap.from(txt.children, { y: 40, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: txt, start: 'top 85%', once: true } });
    });
  });
  // títulos do capítulo de abertura
  const t = document.querySelector('#bbq-title');
  if (t && !reduced) splitWords(t);
}

/* ======================= Boot ======================= */
heroScroll();
renderBurgers();
renderMenuIndex();
renderEvents();
initRail();
lazyMap();
initMarquee();
initAbout();
initBBQ();
initReveals();

const loader = document.querySelector('.loader');
const minDelay = new Promise((r) => setTimeout(r, reduced ? 0 : 900));
const hero3d = await initHero(loader);
await minDelay;
loader?.classList.add('is-done');
revealPage();
heroIntro(hero3d);
ScrollTrigger.refresh();

// chegada via âncora (/#contato vindo de outra página)
if (location.hash) {
  const el = document.querySelector(location.hash);
  if (el) setTimeout(() => import('../core.js').then(({ scrollToTarget }) => scrollToTarget(el)), 500);
}
