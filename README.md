# FatBoy Smoke House — site oficial

Redesign completo do site do **FatBoy Smoke House** (American BBQ · Quiririm, Taubaté – SP).
Site estático, rápido e responsivo, com hambúrguer 3D real (Three.js), animações com GSAP/ScrollTrigger,
scroll suave (Lenis) e atmosfera de fumaça e brasas em canvas.

## Rodar localmente

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera /dist (pronto para publicar)
npm run preview   # serve /dist localmente
```

## Páginas

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Home | `index.html` | Hero 3D, sobre, experiência American BBQ, burgers, índice do cardápio, sugestão do chef, programação, lojinha, reservas, contato + mapa |
| Cardápio | `cardapio.html` | 13 categorias + lojinha, filtros, busca, "Mais pedidos", detalhes do prato em modal |

Links diretos para categorias: `/cardapio.html#burgers`, `#american-bbq`, `#drinks`, `#lojinha` etc.
As URLs antigas do Wix (`/cardapio`, `/burguers`, `/americanbbq`…) são redirecionadas em `public/_redirects` (Netlify) e `vercel.json` (Vercel).

## Como atualizar o conteúdo

Todo o conteúdo comercial fica em `src/data/` — **não é preciso mexer no HTML**:

- **`src/data/menu.js`** — categorias, pratos, descrições, preços, fotos, "Mais pedidos", "Sugestão do Chef" e lojinha.
  - `img: 'fat-burger'` → usa `public/img/fat-burger.webp` (e `fat-burger-sm.webp` no mobile).
  - `img: null` → card com o logotipo (prato sem foto).
  - `smoke: '12h'` → selo "12h de defumação"; `signature: true` → selo "Assinatura".
- **`src/data/events.js`** — programação/eventos. Copie um objeto, ajuste `title`, `date` (AAAA-MM-DD), imagem e link.
  Eventos com data passada aparecem automaticamente como "Encerrado".
- **`src/data/site.js`** — telefone, WhatsApp de reservas, e-mail, Instagram, endereço, coordenadas do mapa e horários.
  Header, rodapé, botões e o status "Aberto agora / Fechado" (fuso de São Paulo) usam estes dados.

### Novas fotos
Coloque os originais numa pasta, mapeie o nome em `scripts/images.mjs` e rode
`npm run images -- <pasta>` para gerar as versões WebP (grande e `-sm`).

## Estrutura

```
index.html, cardapio.html     páginas (com includes de partials/)
partials/                     head, header + menu mobile, footer + dock (HTML compartilhado)
src/data/                     conteúdo (cardápio, eventos, informações)
src/js/core.js                scroll suave, header, menu, transições de página, revelações
src/js/hero3d.js              cena Three.js do hambúrguer
src/js/atmosphere.js          fumaça e brasas (canvas 2D)
src/js/pages/                 scripts da home e do cardápio
src/styles/main.css           design system e componentes
public/img, public/models     fotos (WebP) e modelos 3D (GLB otimizado)
```

## Performance e acessibilidade

- Three.js carregado sob demanda (chunk separado) apenas na home; modelo GLB comprimido com meshopt + texturas WebP
  (515 KB desktop / 170 KB mobile). Render pausa fora da tela ou com a aba oculta.
- Imagens WebP responsivas com `srcset` e lazy loading; mapa do Google carregado só perto da seção.
- `prefers-reduced-motion`: sem scroll suave, sem pinagens, cena 3D estática, atmosfera estática.
- Sem WebGL: hero usa fotografia real como fallback.
- Navegação por teclado, foco visível, menu e modal com `aria-*`, "Pular para o conteúdo".

## Créditos e licenças

- Fotografias, logotipo e conteúdo: © FatBoy Smoke House (extraídos do site oficial).
- Modelo 3D: ["CC0 - Hamburger"](https://sketchfab.com/3d-models/cc0-hamburger-a6888a07938b4af4986cd05794961250) por **plaggy**,
  licenciado no Sketchfab como [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (uso comercial permitido com atribuição —
  crédito exibido no rodapé). Otimizado com gltf-transform.
- Fontes (SIL OFL): Big Shoulders Display, Manrope, Rye — auto-hospedadas via Fontsource.
- Bibliotecas: three.js (MIT), GSAP (licença padrão GSAP, gratuita), Lenis (MIT).
