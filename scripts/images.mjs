// Converte as fotos originais do FatBoy (baixadas do site antigo) para WebP responsivo.
// Uso: node scripts/images.mjs <pasta-com-originais>
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
const out = path.resolve('public/img');
fs.mkdirSync(out, { recursive: true });

// id da mídia original (Wix) -> nome do arquivo
const map = {
  f7dcb89b: 'hero-mesa-bbq', bb419e24: 'mesa-completa', '4af4f705': 'drinks-rancho', '6ffa9606': 'steak-moto',
  d83f6374: 'fachada-noite', '0483a972': 'evento-workshop-10', '198b64ba': 'banner-cardapio', baf548ec: 'lingua-defumada-banner',
  a9c24b4d: 'lojinha-ambiente', '2191b2a6': 'experiencia-fatboy-wide', '5b590e45': 'picanha-wide',
  c608bdb5: 'porkball', c178384c: 'croquete-brisket', a708d08b: 'batata', '109a2737': 'queijo-coalho', '96d074ee': 'nachos',
  '6326bd1f': 'dadinho-tapioca', a095d13d: 'porchetta', '6cb7a9bb': 'linguica-fatboy', f6355615: 'linguica-costela',
  '917bc109': 'porcao-ranch', '4b6c2f53': 'lingua-bovina', a24c4e1f: 'legumes-grelhados', '3f5b56fb': 'mix-porcoes',
  dd2563c5: 'mac-n-brisket', b05b37f6: 'billy-corn',
  b2877950: 'sobrecoxa', dbebb52e: 'pork-ribs', a2f337fa: 'brisket', '0fbe38e7': 'cupim', '096855dc': 'bandeja',
  c306942f: 'experiencia-fatboy', '35431f13': 'beef-ribs', c757bee6: 'stinko',
  '52462d36': 'ancho-angus', aa99bdcc: 'picanha-premium', f38967e0: 'ancho-individual',
  '0ef7106d': 'salada-fatboy', '9464e78f': 'prato-kids',
  d5076d7e: 'fat-burger', a74925dc: 'fat-bacon', b8a96af0: 'fat-costela', '52ff75ae': 'fat-chicken', '9213cb1b': 'fat-pork',
  ea693956: 'fat-gorgonzola', cc5616ba: 'fat-wagyu', '0180d258': 'fat-cadillac', '460ca521': 'fat-veggie', '96075410': 'fat-cupim',
  '86f5f304': 'fat-picanha',
  a6b6f971: 'brownie', a7cbe91d: 'pudim', '429c0ee9': 'sobremesa-rancho', f28ab066: 'sorvete', '0d6c9053': 'petit-gateau',
  '6bd7b647': 'tropical-pineapple',
  '84a332f9': 'suco-natural', '46b8c45d': 'suco-duas-frutas', '770cd20f': 'limonada-suica', a7f8a6a8: 'soda-italiana',
  c13b5b9d: 'cerveja-black-princess', '9cef1b4d': 'cerveja-spaten', '02054427': 'cerveja-original', '78bf0787': 'cerveja-heineken',
  d717d4c1: 'chopp-black-princess', fd51783a: 'chopp-black-princess-ipa',
  f835b377: 'caipirinha', '99fceb4c': 'caipiroska', '936cdf19': 'gin-tonic-fruit', '55a5b166': 'drink-rancho',
  '40eb965e': 'gin-tropical', '55bbdb5b': 'fitzgerald', bb008ac9: 'ketel-mule', f3a2b196: 'mojito', '5c5dc2dc': 'blonde-citrus',
  '1eea73a5': 'aperol-spritz', '4eee3d4f': 'negroni', '3d6f9f33': 'gin-pitaya', '406fb6af': 'paloma', '24612955': 'mocktail',
  '369f3aa2': 'arroz', '6a40dc66': 'feijao', cb0576b9: 'coleslaw',
  '40b6d847': 'camiseta-pork-1', '717c997f': 'camiseta-pork-2', '64803243': 'camiseta-pork-3', '70dc2fd6': 'camiseta-pork-4',
  '92c4b0ed': 'camiseta-rider-1', a8bfdaf1: 'camiseta-rider-2', '6685bed8': 'camiseta-smoke-1', af5c3049: 'camiseta-smoke-2',
  '518e87d3': 'bones-1', '68b38c88': 'bones-2', '5fccf9db': 'temperos-1', f42871ce: 'temperos-2',
};
const files = fs.readdirSync(src);
let n = 0;
await Promise.all(Object.entries(map).map(async ([id, name]) => {
  const f = files.find((x) => x.startsWith('21a6cf_' + id));
  if (!f) { console.warn('faltando', id, name); return; }
  const img = sharp(path.join(src, f)).rotate();
  const big = name.startsWith('hero') || name.includes('banner') || name.includes('wide') || name === 'fachada-noite' || name === 'mesa-completa';
  await img.clone().resize({ width: big ? 2000 : 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(out, name + '.webp'));
  await img.clone().resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(out, name + '-sm.webp'));
  n++;
}));
// logotipos
for (const [id, name] of [['6d079da2', 'logo-fatboy'], ['6ecabaaa', 'logo-wordmark'], ['36534da0', 'cactus']]) {
  const f = files.find((x) => x.startsWith('21a6cf_' + id));
  await sharp(path.join(src, f)).resize({ width: 600, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(path.join(out, name + '.png'));
  await sharp(path.join(src, f)).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 90 }).toFile(path.join(out, name + '.webp'));
}
console.log('ok', n);
