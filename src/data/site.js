// Informações oficiais do FatBoy Smoke House (fonte: site original e canais oficiais).
// Edite aqui para atualizar contatos, horários e links em todo o site.

const WHATSAPP_RESERVAS = '5512988518700';

export const site = {
  name: 'FatBoy Smoke House',
  phoneDisplay: '(12) 98851-8700',
  phoneHref: 'tel:+5512988518700',
  whatsapp: WHATSAPP_RESERVAS,
  reservaUrl: `https://api.whatsapp.com/send?phone=${WHATSAPP_RESERVAS}&text=${encodeURIComponent('Olá! Gostaria de saber como funciona as reservas...')}`,
  email: 'fatboydefumados@gmail.com',
  instagram: 'https://www.instagram.com/fatboydefumados/',
  instagramHandle: '@fatboydefumados',
  address: {
    street: 'Av. Líbero Indiani, 263',
    district: 'Quiririm',
    city: 'Taubaté',
    state: 'SP',
    lat: -23.0214615,
    lng: -45.636131,
  },
  mapsPlaceUrl:
    'https://www.google.com/maps/place/Fat+boy+defumados/@-23.0214771,-45.6362323,19z/data=!4m6!3m5!1s0x94cc5755f32a0d53:0xfead5fa7e8a5510f!8m2!3d-23.0214615!4d-45.636131',
  mapsEmbedUrl: 'https://www.google.com/maps?q=-23.0214615,-45.636131&z=17&hl=pt-BR&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=-23.0214615%2C-45.636131&travelmode=driving',
  // 0 = domingo ... 6 = sábado. Horários em America/Sao_Paulo. close "24:00" = meia-noite.
  hours: [
    { day: 4, label: 'Quinta-feira', short: 'Qui', open: '17:00', close: '24:00' },
    { day: 5, label: 'Sexta-feira', short: 'Sex', open: '17:00', close: '24:00' },
    { day: 6, label: 'Sábado', short: 'Sáb', open: '11:30', close: '24:00' },
    { day: 0, label: 'Domingo', short: 'Dom', open: '11:30', close: '18:00' },
  ],
};

export const fullAddress = `${site.address.street} — ${site.address.district}, ${site.address.city} – ${site.address.state}`;

export function fmtTime(t) {
  return t === '24:00' ? '00:00' : t;
}

/** Retorna { open: boolean, label: string } considerando o fuso de São Paulo. */
export function openStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(now);
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find((p) => p.type === 'weekday').value);
  const h = +parts.find((p) => p.type === 'hour').value % 24;
  const m = +parts.find((p) => p.type === 'minute').value;
  const mins = h * 60 + m;
  const toMin = (s) => { const [a, b] = s.split(':').map(Number); return a * 60 + b; };
  const today = site.hours.find((x) => x.day === wd);
  if (today && mins >= toMin(today.open) && mins < toMin(today.close)) {
    return { open: true, label: `Aberto agora · até ${fmtTime(today.close)}` };
  }
  // próxima abertura
  for (let i = 0; i < 8; i++) {
    const d = (wd + i) % 7;
    const slot = site.hours.find((x) => x.day === d);
    if (!slot) continue;
    if (i === 0 && mins >= toMin(slot.open)) continue;
    const when = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : slot.label.toLowerCase();
    return { open: false, label: `Fechado · abre ${when} às ${slot.open}` };
  }
  return { open: false, label: 'Fechado' };
}
