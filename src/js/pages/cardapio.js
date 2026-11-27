import { initCore, initReveals, initImageReveal, gsap, ScrollTrigger, reduced, lenis, scrollToTarget, fadeImages } from '../core.js';
import { categories, itemsOf, maisPedidos, findItem, lojinha, img } from '../../data/menu.js';
import { icon } from '../icons.js';

initCore();

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const registry = []; // { id, cat, item }
let uid = 0;

/* ======================= Templates ======================= */
function dishCard(item, cat, level = 3) {
  const id = 'd' + uid++;
  registry.push({ id, cat, item });
  const long = item.price && item.price.length > 12;
  const badges = [
    item.signature ? `<span class="badge badge--red">${icon('star')} Assinatura</span>` : '',
    item.smoke ? `<span class="badge">${icon('fire')} ${esc(item.smoke)} de defumação</span>` : '',
  ].join('');
  const media = item.img
    ? `<img src="${img(item.img, 'sm')}" srcset="${img(item.img, 'sm')} 720w, ${img(item.img)} 1400w" sizes="(max-width: 560px) 92vw, (max-width: 1100px) 46vw, 30vw" alt="${esc(item.name)}" loading="lazy" decoding="async" width="720" height="540" data-fade />`
    : `<div class="dish__noimg"><img src="/img/logo-fatboy.webp" alt="" loading="lazy" /></div>`;
  return `<article class="dish" data-dish="${id}" data-search="${esc(norm(item.name + ' ' + (item.desc || '') + ' ' + (item.note || '') + ' ' + cat.title))}">
    <div class="dish__img">${media}<div class="dish__badges">${badges}</div></div>
    <div class="dish__body">
      <div class="dish__top">
        <div class="dish__title"><h${level} class="dish__name"><button class="dish__btn" type="button" aria-haspopup="dialog">${esc(item.name)}</button></h${level}>${item.note ? `<span class="dish__note">${esc(item.note)}</span>` : ''}</div>
        ${item.price ? `<span class="dish__price${long ? ' long' : ''}">${esc(item.price)}</span>` : ''}
      </div>
      ${item.desc ? `<p class="dish__desc">${esc(item.desc)}</p>` : ''}
      <span class="dish__more">Ver detalhes ${icon('arrow')}</span>
    </div>
  </article>`;
}

function priceList(list, cat) {
  const cols = list.rows.length > 5 ? ' cols' : '';
  return `<div class="price-list" data-list data-cattitle="${esc(norm(cat.title + ' ' + list.title))}" data-search="${esc(norm(list.title + ' ' + list.rows.map((r) => r[0]).join(' ') + ' ' + cat.title))}">
    <h3 class="price-list__title">${esc(list.title)}</h3>
    ${list.intro ? `<p>${esc(list.intro)}</p>` : ''}
    <ul class="${cols}">${list.rows
      .map((r) => `<li data-row="${esc(norm(r[0]))}"><span>${esc(r[0])}</span><span class="dots"></span><b>${esc(r[1])}</b></li>`)
      .join('')}</ul>
  </div>`;
}

function section(cat, i) {
  const count = itemsOf(cat).length + (cat.list ? cat.list.rows.length : 0);
  let body = '';
  if (cat.groups) {
    body = cat.groups
      .map((g) => `<h3 class="group-title">${esc(g.title)}</h3><div class="dish-grid">${g.items.map((it) => dishCard(it, cat, 4)).join('')}</div>`)
      .join('');
  } else if (cat.items) {
    body = `<div class="dish-grid">${cat.items.map((it) => dishCard(it, cat)).join('')}</div>`;
  }
  if (cat.list) body += priceList(cat.list, cat);
  return `<section class="cat-section" id="${cat.id}" data-cat="${cat.id}" aria-labelledby="h-${cat.id}">
    <div class="cat-head">
      <div>
        <span class="count">${String(i + 1).padStart(2, '0')} · ${count} ${count === 1 ? 'item' : 'itens'}</span>
        <h2 class="display h2" id="h-${cat.id}">${esc(cat.title)}</h2>
      </div>
      ${cat.intro ? `<p>${esc(cat.intro)}</p>` : ''}
    </div>
    ${body}
  </section>`;
}

function shopSection(i) {
  return `<section class="cat-section" id="lojinha" data-cat="lojinha" aria-labelledby="h-lojinha">
    <div class="cat-head">
      <div>
        <span class="count">${String(i + 1).padStart(2, '0')} · ${lojinha.items.length} itens</span>
        <h2 class="display h2" id="h-lojinha">${esc(lojinha.title)}</h2>
      </div>
      <p>${esc(lojinha.intro)} Disponíveis no restaurante.</p>
    </div>
    <div class="shop-grid">
      ${lojinha.items
        .map(
          (it) => `<article class="shop-item" data-search="${esc(norm(it.name + ' ' + it.desc + ' lojinha'))}">
            <figure class="shop-tile" style="margin:0">
              <img src="${img(it.imgs[0], 'sm')}" alt="${esc(it.name)}" loading="lazy" decoding="async" />
              <img src="${img(it.imgs[1], 'sm')}" alt="" loading="lazy" decoding="async" />
            </figure>
            <div class="txt"><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p></div>
          </article>`,
        )
        .join('')}
    </div>
  </section>`;
}

/* ======================= Render ======================= */
const chips = document.querySelector('[data-cat-chips]');
const menu = document.querySelector('[data-menu]');
const hlGrid = document.querySelector('[data-hl-grid]');
const hlSection = document.querySelector('[data-highlights]');
const results = document.querySelector('[data-results]');
const search = document.querySelector('[data-search]');

const allCats = [...categories.map((c) => ({ id: c.id, label: c.short, icon: c.icon })), { id: 'lojinha', label: 'Lojinha', icon: 'shop' }];
chips.innerHTML =
  `<button class="cat-chip" type="button" data-filter="all" aria-pressed="true">${icon('fire')} Todos</button>` +
  allCats.map((c) => `<button class="cat-chip" type="button" data-filter="${c.id}" aria-pressed="false">${icon(c.icon)} ${esc(c.label)}</button>`).join('');

menu.innerHTML = categories.map(section).join('') + shopSection(categories.length);

hlGrid.innerHTML = maisPedidos
  .map((ref, i) => {
    const item = findItem(ref.cat, ref.name);
    const cat = categories.find((c) => c.id === ref.cat);
    const id = 'h' + i;
    registry.push({ id, cat, item });
    return `<button class="hl-card" type="button" data-dish="${id}" aria-haspopup="dialog">
      <img src="${img(item.img, 'sm')}" srcset="${img(item.img, 'sm')} 720w, ${img(item.img)} 1400w" sizes="(max-width: 900px) 92vw, 25vw" alt="" loading="lazy" />
      <span class="hl-rank">#${i + 1}</span>
      <span class="hl-card__body"><b>${esc(item.name)}</b><span>${esc(item.price)}</span></span>
    </button>`;
  })
  .join('');

fadeImages(menu);

/* ======================= Filtro e busca ======================= */
const state = { cat: 'all', q: '' };
const sections = [...menu.querySelectorAll('.cat-section')];

function apply({ animate = true } = {}) {
  const q = norm(state.q.trim());
  let shown = 0;
  sections.forEach((sec) => {
    const inCat = state.cat === 'all' || sec.dataset.cat === state.cat;
    let any = false;
    sec.querySelectorAll('[data-search]').forEach((el) => {
      if (el.hasAttribute('data-list')) {
        // listas: filtra linha a linha
        let rowsShown = 0;
        el.querySelectorAll('li').forEach((li) => {
          const ok = !q || li.dataset.row.includes(q) || el.dataset.cattitle.includes(q);
          li.hidden = !ok;
          if (ok) rowsShown++;
        });
        el.hidden = !inCat || rowsShown === 0;
        if (!el.hidden) { any = true; shown += q ? rowsShown : 0; }
        return;
      }
      const ok = !q || el.dataset.search.includes(q);
      el.hidden = !inCat || !ok;
      if (!el.hidden) { any = true; shown++; }
    });
    sec.querySelectorAll('.group-title').forEach((gt) => {
      const grid = gt.nextElementSibling;
      gt.hidden = ![...grid.children].some((c) => !c.hidden);
    });
    sec.hidden = !inCat || !any;
  });
  hlSection.hidden = !(state.cat === 'all' && !q);

  chips.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.cat)));
  if (q) {
    results.innerHTML = shown
      ? `${shown} ${shown === 1 ? 'resultado' : 'resultados'} para “<b>${esc(state.q)}</b>”`
      : '';
  } else results.textContent = '';
  let empty = menu.querySelector('.empty');
  if (q && !shown) {
    if (!empty) {
      empty = document.createElement('div');
      empty.className = 'empty';
      menu.append(empty);
    }
    empty.innerHTML = `<b>Nada na brasa</b>Não encontramos “${esc(state.q)}”. Tente outro termo ou <button class="link-u" type="button" data-clear>limpe a busca</button>.`;
  } else empty?.remove();

  if (animate && !reduced) {
    const visible = menu.querySelectorAll('.cat-section:not([hidden]) .dish:not([hidden]), .cat-section:not([hidden]) .shop-item:not([hidden])');
    gsap.fromTo([...visible].slice(0, 12), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.04, overwrite: true, clearProps: 'transform,opacity' });
  }
  ScrollTrigger.refresh();
}

function scrollToMenuTop() {
  const bar = document.querySelector('.cat-bar');
  const top = document.querySelector('.menu-results');
  if (bar.getBoundingClientRect().top <= 80 || scrollY > top.offsetTop) scrollToTarget(top);
}

function setCat(cat, { scroll = true, push = true } = {}) {
  if (!allCats.some((c) => c.id === cat)) cat = 'all';
  state.cat = cat;
  if (state.q) { state.q = ''; search.value = ''; }
  apply();
  if (push) history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat);
  const chip = chips.querySelector(`[data-filter="${cat}"]`);
  chip?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  if (scroll) scrollToMenuTop();
}

chips.addEventListener('click', (e) => {
  const b = e.target.closest('[data-filter]');
  if (b) setCat(b.dataset.filter);
});

let tSearch;
search.addEventListener('input', () => {
  clearTimeout(tSearch);
  tSearch = setTimeout(() => {
    state.q = search.value;
    if (state.q && state.cat !== 'all') state.cat = 'all';
    apply({ animate: false });
    if (state.q) scrollToMenuTop();
  }, 160);
});
menu.addEventListener('click', (e) => {
  if (e.target.closest('[data-clear]')) { search.value = ''; state.q = ''; apply(); search.focus(); }
});

const fromHash = () => location.hash.slice(1);
addEventListener('fatboy:hash', (e) => setCat(e.detail.slice(1), { push: false }));
addEventListener('hashchange', () => setCat(fromHash(), { push: false }));

/* ======================= Modal do prato ======================= */
const modal = document.querySelector('[data-modal]');
const panel = modal.querySelector('.dish-modal__panel');
let lastFocus = null;

function openDish(id) {
  const rec = registry.find((r) => r.id === id);
  if (!rec) return;
  const { item, cat } = rec;
  lastFocus = document.activeElement;
  modal.querySelector('[data-dm-media]').innerHTML = item.img
    ? `<img src="${img(item.img)}" alt="${esc(item.name)}" />`
    : `<div class="dish__noimg"><img src="/img/logo-fatboy.webp" alt="" /></div>`;
  modal.querySelector('[data-dm-cat]').textContent = cat.title;
  modal.querySelector('[data-dm-title]').textContent = item.name;
  modal.querySelector('[data-dm-note]').textContent = [item.note, item.smoke ? `${item.smoke} de defumação` : ''].filter(Boolean).join(' · ');
  modal.querySelector('[data-dm-desc]').textContent = item.desc || '';
  modal.querySelector('[data-dm-price]').textContent = item.price || '';
  modal.classList.add('is-open');
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  setTimeout(() => modal.querySelector('.dish-modal__close').focus(), 50);
}
function closeDish() {
  if (!modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  lenis?.start();
  document.documentElement.style.overflow = '';
  lastFocus?.focus?.({ preventScroll: true });
}
document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-dish]');
  if (card && !e.target.closest('a')) openDish(card.dataset.dish);
});
modal.addEventListener('click', (e) => e.target.closest('[data-close]') && closeDish());
addEventListener('keydown', (e) => {
  if (!modal.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeDish();
  if (e.key === 'Tab') {
    const f = [...panel.querySelectorAll('a[href],button')].filter((x) => x.offsetParent);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ======================= Boot ======================= */
initReveals();
initImageReveal();
const initial = fromHash();
apply({ animate: false });
if (initial) {
  setCat(initial, { scroll: false, push: false });
  requestAnimationFrame(() => setTimeout(() => scrollToTarget(document.querySelector('.menu-results'), true), 60));
}
if (!reduced) {
  gsap.from('.menu-hero .lead, .menu-hero .btn, .menu-hero .eyebrow', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.3 });
  ScrollTrigger.batch('.cat-head', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1 }),
  });
}
