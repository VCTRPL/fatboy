// Programação e eventos do FatBoy.
// Para adicionar um evento, copie um objeto abaixo e ajuste os campos.
// `date` no formato AAAA-MM-DD. Eventos com data passada aparecem como "Encerrado" automaticamente.

const WA = (text) => `https://api.whatsapp.com/send?phone=5512988518700&text=${encodeURIComponent(text)}`;

export const events = [
  {
    id: 'workshop-american-bbq-10',
    title: '10ª Edição Workshop American Barbecue',
    kicker: 'Curso American BBQ',
    date: '2025-11-21',
    weekday: 'Sexta-feira',
    time: '8h da manhã',
    location: 'FatBoy Smoke House · Taubaté – SP',
    image: '/img/evento-workshop-10.webp',
    imageSm: '/img/evento-workshop-10-sm.webp',
    description:
      'Curso 100% prático: você irá aprender todas as técnicas com a mão na massa. Inscrições abertas — garanta sua vaga.',
    tags: ['Workshop', 'Mão na massa', 'Vagas limitadas'],
    // textos usados automaticamente depois que a data passa
    descriptionPast:
      'Curso 100% prático: todas as técnicas de American Barbecue com a mão na massa. Esta edição já aconteceu — fale com a gente para saber da próxima turma.',
    tagsPast: ['Workshop', 'Mão na massa'],
    cta: { label: 'Ver mais', href: WA('Olá, gostaria de saber mais sobre o curso...') },
    ctaPast: { label: 'Quero saber da próxima turma', href: WA('Olá, gostaria de saber mais sobre o curso...') },
  },
];

export function isPast(ev, now = new Date()) {
  const end = new Date(ev.date + 'T23:59:59-03:00');
  return end < now;
}
