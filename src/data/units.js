// Unidades do FatBoy em Taubaté.
// Fonte: perfil público de cada unidade no Google Maps (endereço, horários, categoria,
// acessibilidade) e avaliações de clientes no Google — consultados em 01/12/2026.
// Só entra aqui o que foi confirmado. Para incluir algo novo (ex.: estacionamento,
// espaço kids em outra unidade), acrescente um item em `amenities` com a fonte.
//
// hours: 0 = domingo ... 6 = sábado (fuso America/Sao_Paulo). close "24:00" = meia-noite.

const WA = '5512988518700';
const waText = (unit) =>
  `https://api.whatsapp.com/send?phone=${WA}&text=${encodeURIComponent(`Olá! Gostaria de informações sobre a unidade ${unit}.`)}`;
const dir = (lat, lng) => `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lng}&travelmode=driving`;
const embed = (lat, lng) => `https://www.google.com/maps?q=${lat},${lng}&z=17&hl=pt-BR&output=embed`;

export const units = [
  {
    id: 'quiririm',
    name: 'FatBoy Quiririm',
    short: 'Quiririm',
    badge: 'Casa original',
    kind: 'Smokehouse · American BBQ',
    tagline: 'O rancho onde tudo começou',
    description:
      'A casa original do FatBoy, no distrito de Quiririm. Cardápio completo de American e Brazilian BBQ, chopp gelado, decoração texana e área externa para curtir o fim de semana em família.',
    street: 'Av. Líbero Indiani, 263',
    district: 'Quiririm',
    cep: '12043-320',
    lat: -23.0215742,
    lng: -45.6360359,
    placeUrl:
      'https://www.google.com/maps/place/Fat+Boy+Defumados/@-23.0215742,-45.6360359,17z/data=!4m6!3m5!1s0x94cc5755f32a0d53:0xfead5fa7e8a5510f!8m2!3d-23.0215742!4d-45.6360359',
    hours: [
      { day: 4, open: '17:00', close: '24:00' },
      { day: 5, open: '17:00', close: '24:00' },
      { day: 6, open: '11:30', close: '24:00' },
      { day: 0, open: '11:30', close: '18:00' },
    ],
    amenities: [
      { icon: 'kid', label: 'Brinquedão ao ar livre para as crianças', source: 'avaliações Google' },
      { icon: 'music', label: 'Música ao vivo e shows de rock', source: 'avaliações Google' },
      { icon: 'mug', label: 'Chopp e cardápio completo', source: 'site / avaliações' },
      { icon: 'shop', label: 'Lojinha FatBoy', source: 'site' },
      { icon: 'access', label: 'Acessível: entrada, assento, banheiro e estacionamento', source: 'perfil Google' },
    ],
    visual: { type: 'photo', img: 'fachada-noite', alt: 'Área externa do FatBoy Quiririm à noite' },
  },
  {
    id: 'mirante',
    name: 'FatBoy Pocket Mirante',
    short: 'Mirante',
    badge: 'Formato pocket',
    kind: 'Burgers & lanches defumados',
    tagline: 'Burger defumado com pôr do sol',
    description:
      'Nosso formato pocket no Jardim das Bandeiras: um FatBoy compacto, para um burger defumado no fim de tarde com vista para o pôr do sol.',
    street: 'Av. Padre Hugo Bertonazzi, 1200 – Loja 07',
    district: 'Jardim das Bandeiras',
    cep: '12043-382',
    lat: -23.0086745,
    lng: -45.6073504,
    placeUrl:
      'https://www.google.com/maps/place/Fat+Boy+Pocket+Mirante/@-23.0086745,-45.6073504,17z/data=!4m6!3m5!1s0x94cc57d312f4de6b:0x827b6a982268e892!8m2!3d-23.0086745!4d-45.6073504',
    hours: [
      { day: 3, open: '15:00', close: '21:30' },
      { day: 4, open: '15:00', close: '21:30' },
      { day: 5, open: '15:00', close: '22:30' },
      { day: 6, open: '11:30', close: '23:00' },
      { day: 0, open: '11:30', close: '21:00' },
    ],
    amenities: [
      { icon: 'burger', label: 'Formato pocket: burgers, lanches e porções', source: 'perfil e avaliações Google' },
      { icon: 'sun', label: 'Vista para o pôr do sol', source: 'avaliações Google' },
      { icon: 'clock', label: 'De quarta a sexta a partir das 15h', source: 'perfil Google' },
    ],
    visual: { type: 'photo', img: 'unidade-mirante', alt: 'Área externa coberta do FatBoy Pocket Mirante ao pôr do sol, com mesas e vista para as montanhas' },
  },
  {
    id: 'celeiro',
    name: 'FatBoy Celeiro',
    short: 'Celeiro',
    badge: 'Casa nova',
    kind: 'Restaurante norte-americano',
    tagline: 'Do almoço à meia-noite',
    description:
      'A casa mais nova da família, na Esplanada Independência. Ambiente aconchegante e climatizado, espaço pet e cozinha aberta do almoço até a meia-noite, de terça a domingo.',
    street: 'Av. Prof. Ernesto de Oliveira Filho, 2035',
    district: 'Esplanada Independência',
    cep: '12051-690',
    lat: -23.0297517,
    lng: -45.5773593,
    placeUrl:
      'https://www.google.com/maps/place/Fat+Boy+Celeiro/@-23.0297517,-45.5773593,17z/data=!4m6!3m5!1s0x94ccf929796e18e1:0x9596925e22781022!8m2!3d-23.0297517!4d-45.5773593',
    hours: [2, 3, 4, 5, 6, 0].map((day) => ({ day, open: '11:30', close: '24:00' })),
    amenities: [
      { icon: 'paw', label: 'Espaço pet', source: 'avaliações Google' },
      { icon: 'snow', label: 'Ambiente climatizado', source: 'avaliações Google' },
      { icon: 'music', label: 'Música ambiente', source: 'avaliações Google' },
      { icon: 'clock', label: 'Terça a domingo, das 11h30 à meia-noite', source: 'perfil Google' },
    ],
    visual: { type: 'photo', img: 'unidade-celeiro', alt: 'Fachada do FatBoy Celeiro com letreiro luminoso, bandeira do Texas e cactos' },
  },
].map((u) => ({
  ...u,
  directionsUrl: dir(u.lat, u.lng),
  embedUrl: embed(u.lat, u.lng),
  whatsappUrl: waText(u.name),
  fullAddress: `${u.street} — ${u.district}, Taubaté – SP`,
}));

export const DAY_NAMES = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
export const DAY_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const toMin = (s) => { const [a, b] = s.split(':').map(Number); return a * 60 + b; };
const fmt = (t) => (t === '24:00' ? 'meia-noite' : t.replace(':00', 'h').replace(':', 'h'));
export const fmtHour = fmt;

function nowSP(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(now);
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find((p) => p.type === 'weekday').value);
  const h = +parts.find((p) => p.type === 'hour').value % 24;
  const m = +parts.find((p) => p.type === 'minute').value;
  return { wd, mins: h * 60 + m };
}

/** Status de uma unidade: { open, label, short, minutesToOpen } */
export function unitStatus(unit, now = new Date()) {
  const { wd, mins } = nowSP(now);
  const today = unit.hours.find((x) => x.day === wd);
  if (today && mins >= toMin(today.open) && mins < toMin(today.close)) {
    return { open: true, label: `Aberto agora · até ${fmt(today.close).replace('meia-noite', 'a meia-noite')}`, short: `até ${fmt(today.close).replace('meia-noite', 'a meia-noite')}`, minutesToOpen: 0 };
  }
  for (let i = 0; i < 8; i++) {
    const d = (wd + i) % 7;
    const slot = unit.hours.find((x) => x.day === d);
    if (!slot || (i === 0 && mins >= toMin(slot.open))) continue;
    const when = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : DAY_NAMES[d].toLowerCase();
    return {
      open: false,
      label: `Fechado · abre ${when} às ${fmt(slot.open)}`,
      short: `abre ${when} às ${fmt(slot.open)}`,
      minutesToOpen: i * 1440 + toMin(slot.open) - mins,
    };
  }
  return { open: false, label: 'Fechado', short: 'fechado', minutesToOpen: Infinity };
}

/** Resumo das 3 casas para o selo do hero. */
export function allStatus(now = new Date()) {
  const st = units.map((u) => ({ u, s: unitStatus(u, now) }));
  const open = st.filter((x) => x.s.open);
  if (open.length === units.length) return { open: true, label: 'As 3 casas abertas agora' };
  if (open.length) return { open: true, label: `Aberto agora: ${open.map((x) => x.u.short).join(' e ')}` };
  const next = st.sort((a, b) => a.s.minutesToOpen - b.s.minutesToOpen)[0];
  return { open: false, label: `Fechado agora · ${next.u.short} ${next.s.short}` };
}

/** Horário de hoje de uma unidade, ex.: "11h30 – 00:00" ou null. */
export function todayHours(unit, now = new Date()) {
  const { wd } = nowSP(now);
  const t = unit.hours.find((x) => x.day === wd);
  return t ? `${fmt(t.open)} – ${fmt(t.close)}` : null;
}

/** Linhas de horário agrupando dias iguais: [{ days: 'Ter a Dom', hours: '11h30 – 00:00' }]. */
export function hoursTable(unit) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const rows = [];
  for (const d of order) {
    const h = unit.hours.find((x) => x.day === d);
    const label = h ? `${fmt(h.open)} – ${fmt(h.close)}` : 'Fechado';
    const last = rows[rows.length - 1];
    if (last && last.hours === label) last.to = d;
    else rows.push({ from: d, to: d, hours: label });
  }
  return rows.map((r) => ({ days: r.from === r.to ? DAY_SHORT[r.from] : `${DAY_SHORT[r.from]} a ${DAY_SHORT[r.to]}`, hours: r.hours, closed: r.hours === 'Fechado' }));
}
