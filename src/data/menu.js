// Cardápio oficial do FatBoy Smoke House — transcrito do site original (fatboysmokehouse.com.br).
// Para atualizar: edite nome, descrição, preço ou imagem do item. `img` é o nome do arquivo em /public/img
// (sem extensão). Use `img: null` quando o item não tiver fotografia.
// `list` = tabela de preços simples (sem foto). `smoke` = horas de defumação, exibido como selo.

export const categories = [
  {
    id: 'entradas',
    title: 'Entradas e Porções',
    short: 'Entradas',
    icon: 'bowl',
    cover: 'porchetta',
    intro: 'Para abrir a mesa: defumados, crocantes e feitos para dividir.',
    items: [
      { name: 'Porkball', note: '6 unidades', desc: 'Copa lombo desfiado e defumado por 8h em lenha frutífera, recheado com delicioso catupiry, empanado na farinha panko.', price: 'R$ 46', img: 'porkball', smoke: '8h' },
      { name: 'Croquete de Brisket com Gorgonzola', note: '6 unidades', desc: 'Brisket Angus defumado por 10h até chegar o ponto de desfiar, recheado com blue cheese, empanado na panko. Acompanha maionese do rancho.', price: 'R$ 48', img: 'croquete-brisket', smoke: '10h' },
      { name: 'Batata Tradicional ou Rústica', desc: 'Sour cream ou american cheese R$ 44 · American cheese e bacon R$ 48 · Sour cream e brisket desfiado R$ 55', price: 'R$ 36', img: 'batata' },
      { name: 'Queijo Coalho Grelhado', note: '3 unidades', desc: 'Acompanha geleia de pimenta.', price: 'R$ 38', img: 'queijo-coalho' },
      { name: 'Nachos com Chilli Beans e Sour Cream', desc: 'Adicional American Cheese ou molho Fat Boy R$ 8 cada.', price: 'R$ 55', img: 'nachos' },
      { name: 'Dadinho de Tapioca Artesanal', desc: 'Acompanha geleia de pimenta.', price: 'R$ 42', img: 'dadinho-tapioca' },
      { name: 'Porchetta', desc: 'Torresmo com especiarias, defumado por 8h em lenha frutífera. Acompanha geleia de pimenta.', price: 'R$ 49', img: 'porchetta', smoke: '8h' },
      { name: 'Linguiça Defumada Fat Boy', desc: 'Defumada por 5h em lenha frutífera. Acompanha chimichurri e pão da casa.', price: 'R$ 55', img: 'linguica-fatboy', smoke: '5h' },
      { name: 'Linguiça de Costela Bovina Angus', desc: 'Acompanha American Cheese e pão da casa.', price: 'R$ 55', img: 'linguica-costela' },
      { name: 'Porção Ranch', desc: 'Acompanha maionese da casa (alho). 01 pão de alho, 01 linguiça artesanal Fat Boy defumada e 01 queijo coalho.', price: 'R$ 55', img: 'porcao-ranch' },
      { name: 'Língua Bovina', desc: 'Defumada com blend de lenha frutífera por 12h. Acompanha purê de batata artesanal e pão da casa.', price: 'R$ 47', img: 'lingua-bovina', smoke: '12h' },
      { name: 'Legumes Grelhados', desc: 'Abobrinha, cenoura, cebola roxa, milho, tomate, queijo coalho e brócolis finalizado com o nosso tempero de competição.', price: 'R$ 50', img: 'legumes-grelhados' },
      { name: 'Mini Pastéis', note: '6 unidades', desc: '02 unidades de costela com requeijão, 02 unidades de pulled pork e 02 unidades de queijo.', price: 'R$ 40', img: null },
      { name: 'Mix de Porções', desc: '02 Pork Ball, 02 croquetes de brisket c/ gorgonzola, 01 porchetta defumada e 04 mini pastéis (2 queijo e 2 pulled pork).', price: 'R$ 107', img: 'mix-porcoes' },
      { name: 'Mac n Brisket', desc: 'Mac n cheese original texano com brisket fatiado e farofa de bacon.', price: 'R$ 65', img: 'mac-n-brisket' },
      { name: 'Billy Corn', desc: 'Milho especial do rancho com manteiga de chimichurri e mussarela gratinada.', price: 'R$ 38', img: 'billy-corn' },
    ],
  },
  {
    id: 'american-bbq',
    title: 'American BBQ',
    short: 'American BBQ',
    icon: 'flag',
    cover: 'experiencia-fatboy',
    featured: true,
    intro: 'Low & slow à moda texana: carnes defumadas por horas em lenha frutífera.',
    items: [
      { name: 'Sobrecoxa', desc: 'Sobrecoxa de frango defumada, acompanha batata frita.', price: 'R$ 69', img: 'sobrecoxa' },
      { name: 'Pork Ribs', desc: 'Costelinha suína defumada por 8h em lenha frutífera, finalizada com molho barbecue. Acompanha batata rústica.', price: 'R$ 109', img: 'pork-ribs', smoke: '8h' },
      { name: 'Brisket', desc: 'Peito bovino Angus defumado por 12h em lenha frutífera. Acompanha batata rústica.', price: 'R$ 119', img: 'brisket', smoke: '12h' },
      { name: 'Cupim', desc: 'Cupim defumado em lenha frutífera. Acompanha batata rústica.', price: 'R$ 119', img: 'cupim' },
      { name: 'Bandeja Texas', note: 'serve de 2 a 3 pessoas', desc: 'Sobrecoxa de frango, brisket e pulled pork defumados em lenha frutífera. Acompanha mac and cheese, milho, picles de cebola roxa e de pepino e salada coleslaw.', price: 'R$ 165', img: 'bandeja' },
      { name: 'Bandeja Memphis', note: 'serve de 2 a 3 pessoas', desc: 'Pork ribs, cupim e sobrecoxa de frango defumados em lenha frutífera. Acompanha mac and cheese, milho, picles de cebola roxa e de pepino e salada coleslaw.', price: 'R$ 205', img: 'bandeja' },
      { name: 'Experiência Fat Boy', note: 'serve de 3 a 4 pessoas', desc: 'Cupim, pork ribs, uma sausage (linguiça Fat Boy), brisket e sobrecoxa de frango desossada defumados em lenha frutífera. Acompanha mac and cheese, salada coleslaw, molho, picles de cebola roxa e de pepino.', price: 'R$ 255', img: 'experiencia-fatboy', signature: true },
      { name: 'Brisket de Wagyu', note: 'serve 2 pessoas', desc: 'Brisket de Wagyu (boi japonês) com batata rústica e salada coleslaw.', price: 'R$ 169', img: 'brisket' },
      { name: 'Beef Ribs', note: 'serve de 2 a 3 pessoas', desc: 'Costela bovina defumada por 12h em lenha frutífera. Acompanha arroz, farofa da casa e batata rústica.', price: 'R$ 245', img: 'beef-ribs', smoke: '12h' },
      { name: 'Stinko', note: 'serve de 2 a 3 pessoas', desc: 'Músculo bovino wagyu inteiro com osso, defumado por 12h em lenha frutífera. Acompanha arroz, farofa da casa e purê de batata.', price: 'R$ 259', img: 'stinko', smoke: '12h' },
    ],
  },
  {
    id: 'brazilian-bbq',
    title: 'Brazilian BBQ',
    short: 'Brazilian BBQ',
    icon: 'grill',
    cover: 'picanha-premium',
    intro: 'Cortes nobres na brasa, com o acompanhamento que a gente ama.',
    groups: [
      {
        title: 'Para compartilhar',
        items: [
          { name: 'Ancho Angus', note: 'serve 2 pessoas', desc: 'Acompanha arroz, farofa da casa, milho, chimichurri fresco e batata frita.', price: 'R$ 235', img: 'ancho-angus' },
          { name: 'Picanha Premium', note: 'serve 2 pessoas', desc: 'Picanha uruguaia de extrema qualidade. Acompanha arroz, farofa da casa, milho, chimichurri fresco e batata frita.', price: 'R$ 269', img: 'picanha-premium' },
        ],
      },
      {
        title: 'Pratos individuais',
        items: [
          { name: 'Ancho Angus', note: 'individual', desc: 'Acompanha arroz, farofa da casa, milho, chimichurri fresco e batata frita.', price: 'R$ 95', img: 'ancho-individual' },
          { name: 'Picanha Premium', note: 'individual', desc: 'Acompanha arroz, farofa da casa, milho, chimichurri fresco e batata frita.', price: 'R$ 105', img: 'picanha-premium' },
        ],
      },
    ],
    list: {
      title: 'Mix Brazilian BBQ',
      intro: '01 linguiça artesanal Fat Boy defumada, 02 pães de alho, queijo coalho grelhado, batata frita e farofa da casa. Escolha seu steak:',
      rows: [
        ['Ancho Angus', 'R$ 265'],
        ['Picanha Premium', 'R$ 285'],
      ],
    },
  },
  {
    id: 'saladas',
    title: 'Saladas',
    short: 'Saladas',
    icon: 'leaf',
    cover: 'salada-fatboy',
    items: [
      { name: 'Salada FatBoy', desc: 'Alface americana, tomate cereja, cebola roxa, palmito, rúcula e molho especial.', price: 'R$ 50', img: 'salada-fatboy' },
    ],
  },
  {
    id: 'kids',
    title: 'Prato Kids',
    short: 'Prato Kids',
    icon: 'kid',
    cover: 'prato-kids',
    items: [
      { name: 'Prato Kids', note: 'opcional com mac n cheese + R$ 15', desc: 'Acompanha arroz, fritas, salada de alface e tomate. Filé de frango R$ 30 · Ancho uruguaio R$ 40.', price: 'R$ 30 | R$ 40', img: 'prato-kids' },
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers e Lanches',
    short: 'Burgers',
    icon: 'burger',
    cover: 'fat-bacon',
    featured: true,
    intro: 'Blend angus defumado em lenha frutífera e finalizado na parrilla. Brioche, queijo derretendo e molho Fat Boy.',
    items: [
      { name: 'Fat Burger', desc: 'Brioche, carne angus 180g defumada em lenha frutífera e finalizada na parrilla, molho do rancho, queijo prato e molho Fat Boy.', price: 'R$ 38', img: 'fat-burger' },
      { name: 'Fat Bacon', desc: 'Brioche, carne angus 180g defumada em lenha frutífera e finalizada na parrilla, molho do rancho, queijo prato, molho Fat Boy e bacon defumado.', price: 'R$ 40', img: 'fat-bacon' },
      { name: 'Fat Costela', desc: 'Brioche, costela bovina defumada por 12h em lenha frutífera, american cheese e farofa de bacon defumado.', price: 'R$ 44', img: 'fat-costela', smoke: '12h' },
      { name: 'Fat Chicken', desc: 'Lanche de sobrecoxa defumada, alface, tomate, cebola roxa, queijo mussarela e molho tasty.', price: 'R$ 42', img: 'fat-chicken' },
      { name: 'Fat Pork', desc: 'Brioche, copa lombo defumado por 8h em lenha frutífera com especiarias da casa e salada coleslaw.', price: 'R$ 40', img: 'fat-pork', smoke: '8h' },
      { name: 'Fat Gorgonzola', desc: 'Brioche, carne angus 180g defumada em lenha frutífera e finalizada na parrilla, molho gorgonzola, rúcula, cebola roxa e chimichurri fresco.', price: 'R$ 46', img: 'fat-gorgonzola' },
      { name: 'Fat Wagyu', desc: 'Brioche, carne wagyu 200g na parrilla, alface americana, cebola roxa, mussarela e molho Fat Boy.', price: 'R$ 55', img: 'fat-wagyu' },
      { name: 'Fat Cadillac', desc: 'Brioche, duas carnes de 110g angus defumadas em lenha frutífera, couve crispy, molho Fat Boy e sour cream.', price: 'R$ 55', img: 'fat-cadillac' },
      { name: 'Fat Veggie', desc: 'Brioche, hambúrguer de soja, molho Fat Boy, queijo mussarela, alface, tomate e cebola roxa.', price: 'R$ 45', img: 'fat-veggie' },
      { name: 'Fat Cupim', desc: 'Pão francês bolinha, maionese de picles, alface americano, cebola roxa, burger angus 180g, queijo mussarela gratinado e cupim defumado desfiado.', price: 'R$ 65', img: 'fat-cupim' },
      { name: 'Fat Picanha', desc: 'Pão francês bolinha, maionese de alho artesanal, burger 180g de picanha angus, alface americano, tomate, queijo prato gratinado e cebola crispy artesanal.', price: 'R$ 65', img: 'fat-picanha' },
    ],
  },
  {
    id: 'sobremesas',
    title: 'Sobremesas',
    short: 'Sobremesas',
    icon: 'cake',
    cover: 'brownie',
    items: [
      { name: 'Brownie', desc: 'Brownie recheado de brigadeiro, com sorvete de creme e farofa doce defumada.', price: 'R$ 26', img: 'brownie' },
      { name: 'Pudim', desc: 'Pudim de leite condensado com farofa doce defumada.', price: 'R$ 18', img: 'pudim' },
      { name: 'Sobremesa do Rancho', desc: 'Sorvete de creme com geleia de pimenta e farofa doce defumada.', price: 'R$ 22', img: 'sobremesa-rancho' },
      { name: 'Sorvete Extra', desc: 'Sorvete de creme com farofa doce defumada.', price: 'R$ 12', img: 'sorvete' },
      { name: 'Petit Gateau', desc: 'Bolo de chocolate com recheio cremoso acompanhado de sorvete de creme.', price: 'R$ 26', img: 'petit-gateau' },
      { name: 'Tropical Pineapple', note: 'sazonal', desc: 'Duas fatias de abacaxi grelhado com açúcar demerara e canela. Acompanha sorvete de creme.', price: 'R$ 22', img: 'tropical-pineapple' },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    short: 'Bebidas',
    icon: 'glass',
    cover: 'suco-duas-frutas',
    items: [
      { name: 'Suco Natural', price: 'R$ 13', img: 'suco-natural' },
      { name: 'Suco Duas Frutas', price: 'R$ 16', img: 'suco-duas-frutas' },
      { name: 'Limonada Suíça', desc: 'Feita com refrigerante de limão (limão, morango ou maracujá).', price: 'R$ 16', img: 'limonada-suica' },
      { name: 'Soda Italiana', desc: 'Consulte sabores.', price: 'R$ 18', img: 'soda-italiana' },
    ],
    list: {
      title: 'Refrigerantes e afins',
      rows: [
        ['Água (com ou sem gás)', 'R$ 7'],
        ['Tônica (normal ou zero)', 'R$ 8'],
        ['Coca-Cola KS (normal ou zero)', 'R$ 8'],
        ['Coca-Cola Zero', 'R$ 8'],
        ['Fanta Guaraná (normal ou zero)', 'R$ 8'],
        ['Fanta Laranja', 'R$ 8'],
        ['Itubaína', 'R$ 8'],
        ['Schweppes Citrus (normal ou zero)', 'R$ 8'],
        ['Sprite', 'R$ 8'],
        ['Suco Del Valle', 'R$ 9'],
        ['Energético 269ml (tradicional ou mango)', 'R$ 15'],
        ['Energético 475ml (mango ou zero)', 'R$ 25'],
      ],
    },
  },
  {
    id: 'cervejas',
    title: 'Cervejas',
    short: 'Cervejas',
    icon: 'bottle',
    cover: 'cerveja-black-princess',
    items: [
      { name: 'Black Princess 600ml', desc: 'Cerveja brasileira, lager. IBU 12.', price: 'R$ 17', img: 'cerveja-black-princess' },
      { name: 'Spaten 600ml', desc: 'Cerveja alemã, puro malte. IBU 16.', price: 'R$ 16', img: 'cerveja-spaten' },
      { name: 'Original 600ml', desc: 'Cerveja brasileira, pilsen. IBU 9,5.', price: 'R$ 18', img: 'cerveja-original' },
      { name: 'Heineken 600ml', desc: 'Cerveja holandesa, pale lager. IBU 18.', price: 'R$ 21', img: 'cerveja-heineken' },
    ],
    list: {
      title: 'Long Neck',
      rows: [
        ['Corona', 'R$ 15'],
        ['Stella sem glúten', 'R$ 15'],
        ['Heineken', 'R$ 15'],
        ['Heineken Zero', 'R$ 15'],
      ],
    },
  },
  {
    id: 'chopps',
    title: 'Chopps',
    short: 'Chopps',
    icon: 'mug',
    cover: 'chopp-black-princess',
    items: [
      { name: 'Chopp Black Princess', desc: '350ml: R$ 18 · 500ml: R$ 23', price: 'R$ 18 | R$ 23', img: 'chopp-black-princess' },
      { name: 'Chopp Black Princess IPA', desc: '350ml: R$ 21 · 500ml: R$ 25', price: 'R$ 21 | R$ 25', img: 'chopp-black-princess-ipa' },
    ],
  },
  {
    id: 'vinhos',
    title: 'Vinhos',
    short: 'Vinhos',
    icon: 'wine',
    list: {
      title: 'Taça de vinho',
      rows: [['Tinto, branco ou rosé', 'R$ 35']],
    },
  },
  {
    id: 'drinks',
    title: 'Drinks',
    short: 'Drinks',
    icon: 'cocktail',
    cover: 'drink-rancho',
    items: [
      { name: 'Caipirinha', desc: 'Limão, morango, maracujá, kiwi ou abacaxi. Opção 2 frutas (adicional R$ 5).', price: 'Cachaça R$ 26 | Saquê R$ 26 | Sagatiba R$ 29', img: 'caipirinha' },
      { name: 'Caipiroska', desc: 'Limão, morango, maracujá, kiwi ou abacaxi.', price: 'Ketel One R$ 33 | Smirnoff R$ 30', img: 'caipiroska' },
      { name: 'Gin Tonic Fruit', desc: 'Gin Tanqueray, água tônica, xarope e fruta (consultar sabores). Adicional espuma de gengibre R$ 4.', price: "Tanqueray R$ 36 | Gordon's R$ 32", img: 'gin-tonic-fruit' },
      { name: 'Drink Especial do Rancho', desc: 'Gin, licor 43, café expresso, água tônica e borda de farofa defumada.', price: 'Tanqueray R$ 43', img: 'drink-rancho', signature: true },
      { name: 'Gin Tropical', desc: 'Gin Tanqueray, energético tropical e gelo de laranja defumada.', price: "Tanqueray R$ 39 | Gordon's R$ 33", img: 'gin-tropical' },
      { name: 'Gin Berry Tropical', desc: 'Gin Tanqueray, Monster Strawberry Dreams sem açúcar e morango.', price: "Tanqueray R$ 39 | Gordon's R$ 33", img: null },
      { name: 'Fitzgerald', desc: 'Gin Tanqueray, limão siciliano e angostura bitter.', price: 'Tanqueray R$ 35', img: 'fitzgerald' },
      { name: 'Ketel Mule', desc: 'Vodka Ketel One, suco de limão, água com gás e espuma de gengibre.', price: 'Ketel One R$ 29 | Smirnoff R$ 26', img: 'ketel-mule' },
      { name: 'Mojito', desc: 'Rum, suco de limão, hortelã, açúcar e água com gás.', price: 'R$ 26', img: 'mojito' },
      { name: 'Blonde Citrus Highball', desc: 'Johnnie Walker Blonde, refrigerante de limão e rodela de laranja.', price: 'R$ 30', img: 'blonde-citrus' },
      { name: 'Aperol Spritz', desc: 'Aperol, prosecco, água com gás e laranja.', price: 'R$ 32', img: 'aperol-spritz' },
      { name: 'Negroni', desc: 'O clássico.', price: 'R$ 35', img: 'negroni' },
      { name: 'Gin Tônica Pitaya', desc: 'Gin Tanqueray, água tônica, suco de limão siciliano, xarope de açúcar e pitaya.', price: "Tanqueray R$ 38 | Gordon's R$ 34", img: 'gin-pitaya' },
      { name: 'Hot Cajarillo', desc: 'Licor 43 e café expresso.', price: 'R$ 35', img: null },
      { name: 'Paloma', desc: 'Tequila Don Julio, xarope de grapefruit, suco de limão siciliano e refrigerante de limão.', price: 'R$ 39', img: 'paloma' },
      { name: 'Mocktail', note: 'drink sem álcool', desc: 'Sorvete, fruta e Sprite. Opção com Smirnoff, cachaça ou Ypioca R$ 27.', price: 'R$ 23', img: 'mocktail' },
    ],
    list: {
      title: 'Doses',
      rows: [
        ['Cachaça (Seleta ou Sagatiba)', 'R$ 15'],
        ['Smirnoff', 'R$ 15'],
        ['Ketel One', 'R$ 20'],
        ['Tanqueray', 'R$ 30'],
        ['Red Label', 'R$ 25'],
        ['Black Label', 'R$ 30'],
        ["Jack Daniel's", 'R$ 30'],
        ['Old Parr', 'R$ 30'],
        ['Campari', 'R$ 25'],
        ['Licor 43', 'R$ 30'],
        ['Jägermeister', 'R$ 30'],
        ['Tequila Don Julio ou José Cuervo', 'R$ 30'],
      ],
    },
  },
  {
    id: 'adicionais',
    title: 'Adicionais',
    short: 'Adicionais',
    icon: 'plus',
    cover: 'coleslaw',
    items: [
      { name: 'Arroz Branco', price: 'R$ 16', img: 'arroz' },
      { name: 'Feijão', price: 'R$ 16', img: 'feijao' },
      { name: 'Salada Coleslaw', price: 'R$ 14', img: 'coleslaw' },
      { name: 'Nachos', price: 'R$ 16', img: null },
      { name: 'Purê de Batata', price: 'R$ 14', img: null },
      { name: 'Chilli Beans', price: 'R$ 16', img: null },
    ],
    list: {
      title: 'E tem mais...',
      rows: [
        ['American Cheese', 'R$ 10'],
        ['Molho de tomate artesanal Fat Boy', 'R$ 10'],
        ['Pão especial da casa', 'R$ 12'],
        ['Geleia de pimenta', 'R$ 10'],
        ['Picles de cebola roxa', 'R$ 7'],
        ['Maionese da casa', 'R$ 7'],
        ['Maionese de picles', 'R$ 8'],
        ['Chimichurri', 'R$ 7'],
        ['Picles de pepino', 'R$ 9'],
        ['Sour cream', 'R$ 10'],
        ['Farofa da casa', 'R$ 9'],
      ],
    },
  },
];

// Destaques do cardápio original ("Mais pedidos" e "Sugestão do Cheff").
export const maisPedidos = [
  { cat: 'american-bbq', name: 'Experiência Fat Boy' },
  { cat: 'entradas', name: 'Croquete de Brisket com Gorgonzola' },
  { cat: 'brazilian-bbq', name: 'Picanha Premium' },
  { cat: 'american-bbq', name: 'Pork Ribs' },
];

export const sugestaoChef = {
  name: 'Língua Defumada',
  tag: 'American BBQ',
  desc: 'Língua defumada com blend de lenha frutífera por 12h. Acompanha purê de batata artesanal e pão da casa.',
  price: 'R$ 47',
  img: 'lingua-defumada-banner',
  photo: 'lingua-bovina',
};

// Lojinha FatBoy (sem preços no site original — consulta na loja).
export const lojinha = {
  id: 'lojinha',
  title: 'Lojinha',
  intro: 'Leve a FatBoy pra casa: camisetas, bonés, temperos e decoração texana.',
  cover: 'lojinha-ambiente',
  items: [
    { name: 'Camiseta FatBoy Pork', desc: 'Camisetas 100% algodão com estampa em silkscreen. Consultar tamanhos disponíveis.', imgs: ['camiseta-pork-1', 'camiseta-pork-2'] },
    { name: 'Camiseta FatBoy Pork', desc: 'Camisetas 100% algodão com estampa em silkscreen. Consultar tamanhos disponíveis.', imgs: ['camiseta-pork-3', 'camiseta-pork-4'] },
    { name: 'Camiseta FatBoy Rider', desc: 'Camisetas 100% algodão com estampa em silkscreen. Consultar tamanhos disponíveis.', imgs: ['camiseta-rider-1', 'camiseta-rider-2'] },
    { name: 'Camiseta FatBoy Smoke', desc: 'Camisetas 100% algodão com estampa em silkscreen. Consultar tamanhos disponíveis.', imgs: ['camiseta-smoke-1', 'camiseta-smoke-2'] },
    { name: 'Bonés FatBoy', desc: 'Bonés FatBoy para você ficar no estilo e não tirar mais a FatBoy da cabeça! Confira os modelos disponíveis na nossa lojinha.', imgs: ['bones-1', 'bones-2'] },
    { name: 'Temperos e Decoração', desc: 'Além dos nossos temperos especiais FatBoy, você pode levar para casa itens decorativos na temática texana.', imgs: ['temperos-1', 'temperos-2'] },
  ],
};

/** Lista achatada de itens de uma categoria (inclui grupos). */
export function itemsOf(cat) {
  if (cat.items) return cat.items;
  if (cat.groups) return cat.groups.flatMap((g) => g.items);
  return [];
}

export function findItem(catId, name) {
  const cat = categories.find((c) => c.id === catId);
  return cat && itemsOf(cat).find((i) => i.name === name);
}

export const img = (name, size = '') => `/img/${name}${size ? '-' + size : ''}.webp`;
