import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
import { site, fullAddress, fmtTime } from './src/data/site.js';
import { units } from './src/data/units.js';

// Contexto de template: {{chave}} nos HTML/partials é substituído por estes valores.
const ctx = {
  phone: site.phoneDisplay,
  phoneHref: site.phoneHref,
  reservaUrl: site.reservaUrl.replace(/&/g, '&amp;'),
  email: site.email,
  instagram: site.instagram,
  instagramHandle: site.instagramHandle,
  street: site.address.street,
  district: site.address.district,
  city: site.address.city,
  state: site.address.state,
  fullAddress,
  mapsPlaceUrl: site.mapsPlaceUrl,
  directionsUrl: site.directionsUrl,
  mapsEmbedUrl: site.mapsEmbedUrl,
  year: String(new Date().getFullYear()),
  hoursList: site.hours
    .map((h) => `<li><span>${h.label}</span> <span>${h.open} às ${fmtTime(h.close)}</span></li>`)
    .join(''),
  unitsFooter: units
    .map((u) => `<li><a href="${u.directionsUrl}" target="_blank" rel="noopener"><b>${u.name}</b><br />${u.street}<br />${u.district}</a></li>`)
    .join(''),
  unitsJsonLd: JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FatBoy Smoke House',
    url: 'https://www.fatboysmokehouse.com.br/',
    email: site.email,
    sameAs: [site.instagram],
    subOrganization: units.map((u) => ({
      '@type': 'Restaurant',
      name: u.name,
      servesCuisine: ['American BBQ', 'Hambúrguer', 'Churrasco'],
      menu: 'https://www.fatboysmokehouse.com.br/cardapio.html',
      telephone: '+55 12 98851-8700',
      address: { '@type': 'PostalAddress', streetAddress: u.street, addressLocality: 'Taubaté', addressRegion: 'SP', postalCode: u.cep, addressCountry: 'BR' },
      geo: { '@type': 'GeoCoordinates', latitude: u.lat, longitude: u.lng },
      hasMap: u.placeUrl,
      openingHoursSpecification: u.hours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][h.day],
        opens: h.open,
        closes: h.close === '24:00' ? '23:59' : h.close,
      })),
    })),
  }).replace(/</g, '\\u003c'),
  hoursRows: site.hours
    .map((h) => `<div><span>${h.label}</span><span>${h.open} – ${fmtTime(h.close)}</span></div>`)
    .join(''),
};

function htmlPartials() {
  const render = (html, depth = 0) => {
    if (depth > 5) return html;
    html = html.replace(/<!--\s*include:([\w-]+)\s*-->/g, (_, name) =>
      render(fs.readFileSync(path.resolve(__dirname, 'partials', name + '.html'), 'utf8'), depth + 1),
    );
    return html.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in ctx ? ctx[k] : m));
  };
  return {
    name: 'fatboy-html-partials',
    transformIndexHtml: { order: 'pre', handler: (html) => render(html) },
    handleHotUpdate({ file, server }) {
      if (file.includes(`${path.sep}partials${path.sep}`)) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  plugins: [htmlPartials()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        cardapio: path.resolve(__dirname, 'cardapio.html'),
      },
    },
  },
  server: { host: true },
});
