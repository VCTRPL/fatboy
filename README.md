# FatBoy Smoke House — site oficial

Redesign completo do site do **FatBoy Smoke House** (American BBQ · Quiririm, Taubaté – SP).
Site estático, rápido e responsivo, com os burgers reais da casa em destaque no hero (fotos recortadas com transições), animações com GSAP/ScrollTrigger,
scroll suave (Lenis) e atmosfera de fumaça e brasas em canvas.

## Rodar localmente

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera /dist (pronto para publicar)
npm run preview   # serve /dist localmente
```

Requisitos: **Node.js 18 ou superior** (`node -v`). Abra o endereço mostrado no terminal
(normalmente http://localhost:5173). Não abra o `index.html` com duplo clique — o site precisa do servidor do Vite.

Se algo der errado:
- `vite: command not found` / `não é reconhecido` → rode `npm install` antes do `npm run dev`.
- Erro de versão do Node → atualize em https://nodejs.org (versão LTS).
- Porta ocupada → `npm run dev -- --port 3000` e abra http://localhost:3000.
- Página em branco → tecle Ctrl+F5 e veja o console do navegador (F12).

## Páginas

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Home | `index.html` | Hero com burgers da casa em transição, sobre, experiência American BBQ, burgers, índice do cardápio, sugestão do chef, programação, lojinha, reservas, contato + mapa |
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
- **`src/data/units.js`** — as 3 casas (Quiririm, Pocket Mirante e Celeiro): endereço, coordenadas, link do Google,
  horários por dia, descrição e estrutura (`amenities`, cada item com a fonte da informação). Alimenta a seção
  "Nossas casas", o quadro "Hoje nas casas", as abas do contato com mapa, o rodapé e os dados estruturados (SEO).
  Para nova estrutura confirmada (ex.: estacionamento, espaço kids), acrescente um item em `amenities`.
- **`src/data/site.js`** — telefone, WhatsApp de reservas, e-mail, Instagram, endereço, coordenadas do mapa e horários.
  Header, rodapé, botões e o status "Aberto agora / Fechado" (fuso de São Paulo) usam estes dados.

### Burgers do hero
A lista fica em `src/js/heroBurger.js` (`HERO_BURGERS`); nome e preço vêm do cardápio. Para incluir outro burger,
gere um recorte PNG com fundo transparente e converta para `public/img/hero-<nome>.webp` (+ `-sm.webp`, 640px).

### Novas fotos
Coloque os originais numa pasta, mapeie o nome em `scripts/images.mjs` e rode
`npm run images -- <pasta>` para gerar as versões WebP (grande e `-sm`).

## Estrutura

```
index.html, cardapio.html     páginas (com includes de partials/)
partials/                     head, header + menu mobile, footer + dock (HTML compartilhado)
src/data/                     conteúdo (cardápio, eventos, informações)
src/js/core.js                scroll suave, header, menu, transições de página, revelações
src/js/heroBurger.js          hero: burgers recortados, transições, flutuação e inclinação
src/js/atmosphere.js          fumaça e brasas (canvas 2D)
src/js/pages/                 scripts da home e do cardápio
src/styles/main.css           design system e componentes
public/img                    fotos (WebP); hero-fat-*.webp são os recortes com fundo transparente
```

## Performance e acessibilidade

- Hero com fotos WebP transparentes (≈120–200 KB desktop, ≈65 KB mobile); só o primeiro burger é pré-carregado,
  os demais carregam em segundo plano. Transições pausam fora da tela ou com a aba oculta.
- Imagens WebP responsivas com `srcset` e lazy loading; mapa do Google carregado só perto da seção.
- `prefers-reduced-motion`: sem scroll suave, sem pinagens, burger estático (troca manual pelos indicadores), atmosfera estática.
- Navegação por teclado, foco visível, menu e modal com `aria-*`, "Pular para o conteúdo".

## Créditos e licenças

- Fotografias, logotipo e conteúdo: © FatBoy Smoke House (extraídos do site oficial).
- Fontes (SIL OFL): Big Shoulders Display, Manrope, Rye — auto-hospedadas via Fontsource.
- Bibliotecas: GSAP (licença padrão GSAP, gratuita), Lenis (MIT).
