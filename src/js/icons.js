// Ícones em linha (SVG) desenhados para o projeto. stroke = currentColor.
const p = {
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M7 11c0-2 1-3 2.5-3S12 9 12 11M12 11c0-2.5 1.5-4 3-4s3 1.5 3 4"/><path d="M9 20h6"/>',
  flag: '<path d="M4 21V4"/><path d="M4 4h15l-2.5 4L19 12H4"/><path d="M8 4v8M4 8h4"/><path d="M5.5 5.5h1M5.5 7h1"/>',
  grill: '<path d="M4 9h16a8 8 0 0 1-16 0Z"/><path d="M8 4c-1 1 1 2 0 3M12 3c-1 1.2 1 2.4 0 3.6M16 4c-1 1 1 2 0 3"/><path d="M8 16l-2 5M16 16l2 5M12 17v4"/>',
  leaf: '<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15Z"/><path d="M5 19 14 10"/>',
  kid: '<circle cx="12" cy="13" r="7"/><path d="M9.5 15.5c1.4 1.2 3.6 1.2 5 0"/><circle cx="9.5" cy="12" r=".6" fill="currentColor"/><circle cx="14.5" cy="12" r=".6" fill="currentColor"/><path d="M8 7c1-2 3-3 5-2.5 1.5.3 2 1.5 1.5 2.5"/>',
  burger: '<path d="M4 10c0-3.5 3.6-6 8-6s8 2.5 8 6Z"/><path d="M3 13.5h18"/><path d="M4 13.5c1 1.5 2 1.5 3 0s2-1.5 3 0 2 1.5 3 0 2-1.5 3 0 2 1.5 3 0"/><path d="M4.5 17h15a0 0 0 0 1 0 0 3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3Z"/><path d="M9 7h.01M12 6h.01M15 7h.01"/>',
  cake: '<path d="M4 20h16V12H4Z"/><path d="M4 15c1.5 1.2 3 1.2 4 0s2.5-1.2 4 0 2.5 1.2 4 0 2.5-1.2 4 0"/><path d="M12 12V8"/><path d="M12 5.5c-.8-.8-.8-1.7 0-2.5.8.8.8 1.7 0 2.5Z"/>',
  glass: '<path d="M6 3h12l-1.5 18h-9Z"/><path d="M6.5 9h11"/><path d="M14 3l3-2"/>',
  bottle: '<path d="M10 2h4v4l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3Z"/><path d="M8 12h8v5H8Z"/>',
  mug: '<path d="M5 6h11v15H5Z"/><path d="M16 9h2.5A1.5 1.5 0 0 1 20 10.5v5a1.5 1.5 0 0 1-1.5 1.5H16"/><path d="M5 6c0-2 2-3 3.5-2.2C9.5 2.5 12 2.5 13 4c1.5-.6 3 .5 3 2"/><path d="M8.5 10v8M12.5 10v8"/>',
  wine: '<path d="M7 3h10c0 5-1.5 8-5 8s-5-3-5-8Z"/><path d="M12 11v9M8 21h8"/><path d="M7.3 6.5h9.4"/>',
  cocktail: '<path d="M4 4h16l-8 9Z"/><path d="M12 13v7M8 21h8"/><circle cx="17.5" cy="4.5" r="2.5"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  shop: '<path d="M4 9h16l-1-5H5Z"/><path d="M5 9v11h14V9"/><path d="M10 20v-6h4v6"/>',
  whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1.2-.5-2.5-1.8-3-3l1-1-1-2Z"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail: '<path d="M3 5h18v14H3Z"/><path d="m3 6 9 7 9-7"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  arrowDown: '<path d="M12 4v16M6 14l6 6 6-6"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
  fire: '<path d="M12 22c4 0 7-2.7 7-7 0-5-4-7-5-11-2 2-3 4-3 6-1-1-2-2-2-4-2 2-4 5-4 9 0 4.3 3 7 7 7Z"/><path d="M12 22c-2 0-3-1.5-3-3.2 0-2 1.5-3 3-5 1.5 2 3 3 3 5 0 1.7-1 3.2-3 3.2Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  chef: '<path d="M7 14a4 4 0 0 1-1-7.9A5 5 0 0 1 12 3a5 5 0 0 1 6 3.1A4 4 0 0 1 17 14"/><path d="M7 14h10v6H7Z"/><path d="M7 17h10"/>',
  paw: '<circle cx="5.5" cy="10" r="2"/><circle cx="9.5" cy="5.5" r="2"/><circle cx="14.5" cy="5.5" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M12 11c-3 0-6 4.5-6 7.2C6 20 7.4 21 9 21c1.2 0 2-.6 3-.6s1.8.6 3 .6c1.6 0 3-1 3-2.8C18 15.5 15 11 12 11Z"/>',
  snow: '<path d="M12 2v20M4 7l16 10M20 7 4 17"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2M3.5 10.5 6.6 9l-.3-3.4M20.5 13.5 17.4 15l.3 3.4M3.5 13.5 6.6 15l-.3 3.4M20.5 10.5 17.4 9l.3-3.4"/>',
  sun: '<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 6v3M4.9 9.9l2.1 2.1M19.1 9.9 17 12M1.5 14.5h2.5M20 14.5h2.5"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M12 7v6h5l2 6"/><path d="M8.5 10.5A5.5 5.5 0 1 0 16 18"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
};

export function icon(name, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || ''}</svg>`;
}

/** Substitui <i data-icon="nome"></i> por SVG. */
export function hydrateIcons(root = document) {
  root.querySelectorAll('i[data-icon]').forEach((el) => {
    el.outerHTML = icon(el.dataset.icon, el.className);
  });
}
