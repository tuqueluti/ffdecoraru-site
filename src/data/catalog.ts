export const BRAND_CONTACT = {
  name: 'FF DECORARU',
  legalSubtitle: 'Personalizados & Brindes',
  tagline: 'Sua marca e seus momentos com acabamento de presente.',
  city: 'Araranguá, SC',
  whatsappDisplay: '+55 48 9643-2012',
  whatsappDigits: '554896432012',
  instagramHandle: '@ffdecoraru',
  instagramUrl: 'https://www.instagram.com/ffdecoraru?igsh=Znc2Ynh6MGptcmd2',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61555860452767',
  email: 'ffde@ffde.com.br',
  hours: 'Segunda a sexta, das 08h às 12h e das 13h às 18h',
  shippingScope: 'Enviamos para todo o Brasil',
} as const;

export type CategoryId =
  | 'todos'
  | 'cangas'
  | 'lencos'
  | 'toalhas-praia'
  | 'toalhas-compactas'
  | 'ponchos'
  | 'bolsas'
  | 'acessorios'
  | 'kits'
  | 'camisetas'
  | 'quadros';

export interface ProductOption {
  label: string;
  shortLabel: string;
  price: number;
  minQty?: number;
  maxQty?: number | null;
  unitSuffix: '/un.' | '/kit' | '/peça' | '/conj.';
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'todos'>;
  categoryLabel: string;
  catalogPage: number;
  image: string;
  dimensions: string;
  fabric: string;
  minOrder: number;
  minOrderLabel: string;
  pricingMode: 'tiers' | 'sizes' | 'kits';
  summary: string;
  note?: string;
  options: ProductOption[];
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'todos', label: 'Todos os Produtos', shortLabel: 'Todos' },
  { id: 'cangas', label: 'Cangas', shortLabel: 'Cangas' },
  { id: 'lencos', label: 'Lenços e Bandanas', shortLabel: 'Lenços' },
  { id: 'toalhas-praia', label: 'Toalhas Banho e Praia', shortLabel: 'Toalhas Praia' },
  { id: 'toalhas-compactas', label: 'Toalhas Fitness e Lavabo', shortLabel: 'Fitness e Lavabo' },
  { id: 'ponchos', label: 'Ponchos', shortLabel: 'Ponchos' },
  { id: 'bolsas', label: 'Bolsas, Sacochilas e Ecobags', shortLabel: 'Bolsas e Ecobags' },
  { id: 'acessorios', label: 'Acessórios e Mesa Posta', shortLabel: 'Acessórios' },
  { id: 'kits', label: 'Kits Higienização', shortLabel: 'Kits' },
  { id: 'camisetas', label: 'Camisetas e Fardamentos', shortLabel: 'Camisetas' },
  { id: 'quadros', label: 'Telas e Quadros', shortLabel: 'Telas e Quadros' },
];

function stdTiers(
  p10: number,
  p50: number,
  p100: number,
  p200: number,
  p300: number,
  unitSuffix: '/un.' | '/conj.' = '/un.',
): ProductOption[] {
  return [
    { label: '10 a 49 unidades', shortLabel: '10–49 un.', price: p10, minQty: 10, maxQty: 49, unitSuffix },
    { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: p50, minQty: 50, maxQty: 99, unitSuffix },
    { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: p100, minQty: 100, maxQty: 199, unitSuffix },
    { label: '200 a 299 unidades', shortLabel: '200–299 un.', price: p200, minQty: 200, maxQty: 299, unitSuffix },
    { label: 'A partir de 300 unidades', shortLabel: '300+ un.', price: p300, minQty: 300, maxQty: null, unitSuffix },
  ];
}

function shirtTiers(): ProductOption[] {
  return [
    { label: '10 a 20 unidades', shortLabel: '10–20 un.', price: 54.9, minQty: 10, maxQty: 20, unitSuffix: '/un.' },
    { label: '21 a 50 unidades', shortLabel: '21–50 un.', price: 49.9, minQty: 21, maxQty: 50, unitSuffix: '/un.' },
    { label: '51 a 100 unidades', shortLabel: '51–100 un.', price: 44.9, minQty: 51, maxQty: 100, unitSuffix: '/un.' },
    { label: '101 a 200 unidades', shortLabel: '101–200 un.', price: 42.9, minQty: 101, maxQty: 200, unitSuffix: '/un.' },
    { label: '201 ou mais unidades', shortLabel: '201+ un.', price: 39.9, minQty: 201, maxQty: null, unitSuffix: '/un.' },
  ];
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // PÁGINA 2: CANGAS
  {
    id: 'canga-personalizada',
    name: 'Canga Personalizada',
    category: 'cangas',
    categoryLabel: 'Cangas',
    catalogPage: 2,
    image: './assets/products/canga-personalizada.webp?v=4k',
    dimensions: '85 x 135 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Estampa total em alta definição com toque macio, leveza e secagem rápida para eventos de verão, resorts e ações de marca.',
    options: stdTiers(54.9, 49.9, 44.9, 39.9, 37.9),
  },
  {
    id: 'canga-com-saquinho',
    name: 'Canga com Saquinho Personalizada',
    category: 'cangas',
    categoryLabel: 'Cangas',
    catalogPage: 2,
    image: './assets/products/canga-com-saquinho.webp?v=4k',
    dimensions: 'Canga 85 x 135 cm + Saquinho 10 x 38 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Acompanha saquinho organizador estampado na mesma identidade visual da canga, pronta para entrega como presente corporativo.',
    options: stdTiers(59.9, 54.9, 49.9, 44.9, 39.9),
  },
  {
    id: 'canga-atoalhada',
    name: 'Canga Atoalhada Dupla Face',
    category: 'cangas',
    categoryLabel: 'Cangas',
    catalogPage: 2,
    image: './assets/products/canga-atoalhada.webp?v=4k2',
    dimensions: '85 x 135 cm (frente e costas)',
    fabric: 'Frente Four Way estampada + Costas em Microfibra Felpuda',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Une a frente totalmente estampada em Four Way com o verso atoalhado em microfibra felpuda para maior absorção na praia e piscina.',
    options: stdTiers(69.9, 64.9, 59.9, 55.9, 52.9),
  },

  // PÁGINA 3: LENÇOS E BANDANA
  {
    id: 'lenco-30x160',
    name: 'Lenço Echarpe 30x160 cm',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/lenco-30x160.webp?v=4k',
    dimensions: '30 x 160 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Formato alongado tipo echarpe para uniformização institucional, comissões de eventos, grupos e presentes corporativos.',
    options: stdTiers(39.9, 37.9, 35.9, 33.9, 31.9),
  },
  {
    id: 'lenco-90x90',
    name: 'Lenço Personalizado 90x90 cm',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/lenco-90x90.webp?v=4k',
    dimensions: '90 x 90 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Maior formato quadrado da linha, indicado para amarrações amplas, moda autoral e coleções promocionais.',
    options: stdTiers(49.9, 44.9, 39.9, 34.9, 29.9),
  },
  {
    id: 'lenco-70x70',
    name: 'Lenço Personalizado 70x70 cm',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/lenco-70x70.webp?v=4k',
    dimensions: '70 x 70 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Medida versátil para pescoço, cabelo ou alça de bolsa, com caimento leve e definição nítida de detalhes.',
    options: stdTiers(34.9, 29.9, 27.9, 26.9, 25.9),
  },
  {
    id: 'lenco-60x60',
    name: 'Lenço Personalizado 60x60 cm',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/lenco-60x60.webp?v=4k',
    dimensions: '60 x 60 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Tamanho clássico de bandana quadrada para equipes de recepção, convenções, encontros e lembranças de marca.',
    options: stdTiers(32.9, 27.9, 25.9, 24.9, 23.9),
  },
  {
    id: 'lenco-50x50',
    name: 'Lenço Personalizado 50x50 cm',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/lenco-50x50.webp?v=4k',
    dimensions: '50 x 50 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Formato médio prático para kits de boas-vindas, ações sazonais, viagens e identificação de grupos.',
    options: stdTiers(29.9, 26.9, 24.9, 23.9, 20.9),
  },
  {
    id: 'lenco-40x40',
    name: 'Lenço Personalizado 40x40 cm',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/lenco-40x40.webp?v=4k',
    dimensions: '40 x 40 cm',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Opção compacta de excelente custo por unidade para grandes tiragens em festas, comitivas e eventos.',
    options: stdTiers(26.9, 23.9, 20.9, 19.9, 18.9),
  },
  {
    id: 'bandana-diagonal',
    name: 'Bandana Triangular Personalizada',
    category: 'lencos',
    categoryLabel: 'Lenços e Bandanas',
    catalogPage: 3,
    image: './assets/products/bandana-diagonal.webp?v=4k',
    dimensions: '90 x 90 x 127 cm na diagonal',
    fabric: 'Tecido Four Way (96% Poliéster, 4% Elastano)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Corte triangular pronto para amarração direta sem volume extra, muito procurado para festivais, ações promocionais e linha pet.',
    options: stdTiers(32.9, 29.9, 28.9, 26.9, 25.9),
  },

  // PÁGINA 4: TOALHAS BANHO / PRAIA
  {
    id: 'toalha-infantil-capuz',
    name: 'Toalha Infantil com Capuz',
    category: 'toalhas-praia',
    categoryLabel: 'Toalhas Banho e Praia',
    catalogPage: 4,
    image: './assets/products/toalha-infantil-capuz.webp?v=4k',
    dimensions: '65 x 105 cm',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Toalha com capuz integrado e estampa personalizada com nome, tema ou identidade visual para escolas, festas infantis e linhas kids.',
    note: 'Confirme no WhatsApp a condição para pedidos acima de 200 unidades.',
    options: [
      { label: '10 a 49 unidades', shortLabel: '10–49 un.', price: 49.9, minQty: 10, maxQty: 49, unitSuffix: '/un.' },
      { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: 47.9, minQty: 50, maxQty: 99, unitSuffix: '/un.' },
      { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: 45.9, minQty: 100, maxQty: 199, unitSuffix: '/un.' },
      { label: '200 a 299 unidades', shortLabel: '200–299 un.', price: 43.9, minQty: 200, maxQty: 299, unitSuffix: '/un.' },
      { label: 'Acima de 300 unidades (ref. catálogo)', shortLabel: '300+ un.', price: 40.9, minQty: 300, maxQty: null, unitSuffix: '/un.' },
    ],
  },
  {
    id: 'toalha-personalizada',
    name: 'Toalha de Banho e Praia Personalizada',
    category: 'toalhas-praia',
    categoryLabel: 'Toalhas Banho e Praia',
    catalogPage: 4,
    image: './assets/products/toalha-personalizada.webp?v=4k',
    dimensions: '75 x 135 cm',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Toalha de tamanho completo com área total de estampa, secagem rápida e ótimo rendimento de cor em fotografias e degradês.',
    options: stdTiers(44.9, 42.9, 40.9, 38.9, 36.9),
  },
  {
    id: 'toalha-premium-jacquard',
    name: 'Toalha Premium Jacquard',
    category: 'toalhas-praia',
    categoryLabel: 'Toalhas Banho e Praia',
    catalogPage: 4,
    image: './assets/products/toalha-premium-jacquard.webp?v=4k',
    dimensions: '75 x 135 cm',
    fabric: 'Microfibra Felpuda Jacquard (80% Poliéster, 20% Poliamida #220 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Gramatura superior de 220 g/m² com textura Jacquard encorpada para presentes executivos, hotelaria, clubes e kits especiais.',
    options: stdTiers(49.9, 47.9, 43.9, 43.9, 41.9),
  },
  {
    id: 'toalha-capa-cadeira',
    name: 'Toalha Capa de Cadeira com Franjas',
    category: 'toalhas-praia',
    categoryLabel: 'Toalhas Banho e Praia',
    catalogPage: 4,
    image: './assets/products/toalha-capa-cadeira.webp?v=4k2',
    dimensions: '75 x 135 cm (com encaixe superior e franjas)',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Veste o encosto da espreguiçadeira ou cadeira de praia sem escorregar, mantendo a marca visível na frente e nas costas.',
    options: stdTiers(69.9, 65.9, 61.9, 57.9, 55.9),
  },

  // PÁGINA 5: TOALHAS COMPACTAS
  {
    id: 'toalhinha-20x40',
    name: 'Toalhinha Personalizada 20x40 cm',
    category: 'toalhas-compactas',
    categoryLabel: 'Toalhas Fitness e Lavabo',
    catalogPage: 5,
    image: './assets/products/toalhinha-20x40.webp?v=4k',
    dimensions: '20 x 40 cm',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 98,
    minOrderLabel: 'Pedido mínimo: 98 unidades',
    pricingMode: 'tiers',
    summary: 'Toalhinha de mão para corridas de rua, maratonas, lembrancinhas escolares, kits de higiene e ações de grande volume.',
    options: [
      { label: '98 a 196 unidades', shortLabel: '98–196 un.', price: 6.9, minQty: 98, maxQty: 196, unitSuffix: '/un.' },
      { label: '197 a 392 unidades', shortLabel: '197–392 un.', price: 6.5, minQty: 197, maxQty: 392, unitSuffix: '/un.' },
      { label: '393 a 588 unidades', shortLabel: '393–588 un.', price: 5.9, minQty: 393, maxQty: 588, unitSuffix: '/un.' },
      { label: 'A partir de 589 unidades', shortLabel: '589+ un.', price: 5.2, minQty: 589, maxQty: null, unitSuffix: '/un.' },
    ],
  },
  {
    id: 'toalha-rosto-40x80',
    name: 'Toalha de Rosto Personalizada',
    category: 'toalhas-compactas',
    categoryLabel: 'Toalhas Fitness e Lavabo',
    catalogPage: 5,
    image: './assets/products/toalha-rosto-40x80.webp?v=4k',
    dimensions: '40 x 80 cm',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Muito utilizada em torneios de beach tennis, arenas esportivas, pousadas, clínicas de estética e kits de padrinhos.',
    options: stdTiers(23.9, 21.9, 20.9, 19.9, 18.9),
  },
  {
    id: 'toalha-cabelo',
    name: 'Toalha Touca para Cabelo',
    category: 'toalhas-compactas',
    categoryLabel: 'Toalhas Fitness e Lavabo',
    catalogPage: 5,
    image: './assets/products/toalha-cabelo.webp?v=4k',
    dimensions: 'Modelagem anatômica com fechamento',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Touca de secagem capilar personalizada para salões de beleza, spas, marcas de cosméticos e brindes de autocuidado.',
    options: stdTiers(29.9, 27.9, 25.9, 23.9, 21.9),
  },
  {
    id: 'toalha-fitness-30x75',
    name: 'Toalha Fitness 30x75 cm',
    category: 'toalhas-compactas',
    categoryLabel: 'Toalhas Fitness e Lavabo',
    catalogPage: 5,
    image: './assets/products/toalha-fitness-30x75.webp?v=4k',
    dimensions: '30 x 75 cm',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Proporção alongada pensada para treino, academias, estúdios de pilates, boxes e campeonatos esportivos.',
    options: stdTiers(21.9, 19.9, 18.9, 17.9, 16.9),
  },
  {
    id: 'toalha-lavabo-30x50',
    name: 'Toalha Lavabo 30x50 cm',
    category: 'toalhas-compactas',
    categoryLabel: 'Toalhas Fitness e Lavabo',
    catalogPage: 5,
    image: './assets/products/toalha-lavabo-30x50.webp?v=4k',
    dimensions: '30 x 50 cm',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Toalha compacta de lavabo para consultórios, escritórios, kits corporativos, eventos sociais e uso diário.',
    options: stdTiers(19.9, 17.9, 15.9, 13.9, 11.9),
  },

  // PÁGINA 6: PONCHOS
  {
    id: 'poncho-infantil',
    name: 'Poncho Infantil Personalizado',
    category: 'ponchos',
    categoryLabel: 'Ponchos',
    catalogPage: 6,
    image: './assets/products/poncho-infantil.webp?v=4k',
    dimensions: 'Modelagem infantil com capuz',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Veste fácil após o mar ou natação, com estampa corrida frente, verso e capuz para escolas de natação, resorts e marcas infantis.',
    options: [
      { label: '10 a 49 unidades', shortLabel: '10–49 un.', price: 69.9, minQty: 10, maxQty: 49, unitSuffix: '/un.' },
      { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: 65.9, minQty: 50, maxQty: 99, unitSuffix: '/un.' },
      { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: 59.9, minQty: 100, maxQty: 199, unitSuffix: '/un.' },
      { label: 'A partir de 200 unidades', shortLabel: '200+ un.', price: 59.9, minQty: 200, maxQty: null, unitSuffix: '/un.' },
    ],
  },
  {
    id: 'poncho-adulto',
    name: 'Poncho Adulto Personalizado',
    category: 'ponchos',
    categoryLabel: 'Ponchos',
    catalogPage: 6,
    image: './assets/products/poncho-adulto.webp?v=4k',
    dimensions: 'Modelagem adulto ampla com capuz',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Peça de destaque para surf, esportes aquáticos, beach clubs e ativações de verão, com secagem rápida e conforto térmico.',
    options: [
      { label: '10 a 49 unidades', shortLabel: '10–49 un.', price: 79.9, minQty: 10, maxQty: 49, unitSuffix: '/un.' },
      { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: 75.9, minQty: 50, maxQty: 99, unitSuffix: '/un.' },
      { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: 69.9, minQty: 100, maxQty: 199, unitSuffix: '/un.' },
      { label: 'A partir de 200 unidades', shortLabel: '200+ un.', price: 59.9, minQty: 200, maxQty: null, unitSuffix: '/un.' },
    ],
  },

  // PÁGINA 7 E 8: BOLSAS, SACOCHILAS E ECOBAGS
  {
    id: 'bolsa-35x37',
    name: 'Bolsa Personalizada 35x37 cm',
    category: 'bolsas',
    categoryLabel: 'Bolsas, Sacochilas e Ecobags',
    catalogPage: 7,
    image: './assets/products/bolsa-35x37.webp?v=4k',
    dimensions: '35 x 37 cm',
    fabric: 'Tecido Oxford + Nylon 600 emborrachado',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Bolsa estruturada para congressos, onboarding de equipes, ações de RH e uso diário, resistente e totalmente estampada.',
    options: stdTiers(39.9, 37.9, 35.9, 33.9, 31.9),
  },
  {
    id: 'bolsa-com-forro-58x49',
    name: 'Bolsa com Forro Personalizada 58x49 cm',
    category: 'bolsas',
    categoryLabel: 'Bolsas, Sacochilas e Ecobags',
    catalogPage: 7,
    image: './assets/products/bolsa-com-forro-58x49.webp?v=4k',
    dimensions: '58 x 49 cm',
    fabric: 'Tecido Oxford + Nylon 600 emborrachado com forro e zíper',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Acabamento interno forrado e fechamento superior, ideal para coleções de verão, kits de madrinhas e presentes especiais.',
    options: stdTiers(59.9, 57.9, 45.9, 43.9, 41.9),
  },
  {
    id: 'bolsa-bolsos-laterais-65x65',
    name: 'Bolsa Maxi 65x65 cm com Bolsos Externos',
    category: 'bolsas',
    categoryLabel: 'Bolsas, Sacochilas e Ecobags',
    catalogPage: 7,
    image: './assets/products/bolsa-bolsos-laterais-65x65.webp?v=4k',
    dimensions: '65 x 65 cm',
    fabric: 'Tecido Oxford + Nylon 600',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Amplo espaço interno somado a divisórias frontais personalizáveis para garrafa de água, protetor solar e celular.',
    options: stdTiers(74.9, 69.9, 66.9, 63.9, 59.9),
  },
  {
    id: 'bolsa-maxi-65x65',
    name: 'Bolsa Maxi Personalizada 65x65 cm',
    category: 'bolsas',
    categoryLabel: 'Bolsas, Sacochilas e Ecobags',
    catalogPage: 7,
    image: './assets/products/bolsa-maxi-65x65.webp?v=4k',
    dimensions: '65 x 65 cm',
    fabric: 'Tecido Oxford + Nylon 600 emborrachado',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Formato grande de vitrine para lojas de moda, praia, viagens e ações promocionais de alto impacto visual.',
    options: stdTiers(69.9, 65.9, 62.9, 59.9, 55.9),
  },
  {
    id: 'sacochila-30x40',
    name: 'Sacochila Personalizada 30x40 cm',
    category: 'bolsas',
    categoryLabel: 'Bolsas, Sacochilas e Ecobags',
    catalogPage: 8,
    image: './assets/products/sacochila-30x40.webp?v=4k',
    dimensions: '30 x 40 cm',
    fabric: 'Oxford 100% Poliéster com cordão duplo',
    minOrder: 32,
    minOrderLabel: 'Pedido mínimo: 32 unidades',
    pricingMode: 'tiers',
    summary: 'Mochila saco leve com fechamento por cordão para kits de corrida, feiras, convenções de vendas e embalagens reutilizáveis.',
    note: 'Pedido mínimo do modelo conforme catálogo: 32 unidades.',
    options: [
      { label: '32 a 49 unidades', shortLabel: '32–49 un.', price: 16.9, minQty: 32, maxQty: 49, unitSuffix: '/un.' },
      { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: 14.9, minQty: 50, maxQty: 99, unitSuffix: '/un.' },
      { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: 12.9, minQty: 100, maxQty: 199, unitSuffix: '/un.' },
      { label: '200 a 299 unidades', shortLabel: '200–299 un.', price: 11.9, minQty: 200, maxQty: 299, unitSuffix: '/un.' },
      { label: 'A partir de 300 unidades', shortLabel: '300+ un.', price: 10.9, minQty: 300, maxQty: null, unitSuffix: '/un.' },
    ],
  },
  {
    id: 'ecobag-30x40',
    name: 'Ecobag Personalizada 30x40 cm',
    category: 'bolsas',
    categoryLabel: 'Bolsas, Sacochilas e Ecobags',
    catalogPage: 8,
    image: './assets/products/ecobag-30x40.webp?v=4k',
    dimensions: '30 x 40 cm',
    fabric: 'Oxford 100% Poliéster com alça de cetim',
    minOrder: 32,
    minOrderLabel: 'Pedido mínimo: 32 unidades',
    pricingMode: 'tiers',
    summary: 'Sacola ecológica com estampa total sem limite de cores e alça macia de cetim para agências de turismo, feiras e lojas.',
    note: 'Pedido mínimo do modelo conforme catálogo: 32 unidades.',
    options: [
      { label: '32 a 49 unidades', shortLabel: '32–49 un.', price: 16.9, minQty: 32, maxQty: 49, unitSuffix: '/un.' },
      { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: 14.9, minQty: 50, maxQty: 99, unitSuffix: '/un.' },
      { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: 12.9, minQty: 100, maxQty: 199, unitSuffix: '/un.' },
      { label: '200 a 299 unidades', shortLabel: '200–299 un.', price: 11.9, minQty: 200, maxQty: 299, unitSuffix: '/un.' },
      { label: 'A partir de 300 unidades', shortLabel: '300+ un.', price: 10.9, minQty: 300, maxQty: null, unitSuffix: '/un.' },
    ],
  },

  // PÁGINA 9: ACESSÓRIOS E MESA POSTA
  {
    id: 'mascara-dormir',
    name: 'Máscara de Dormir Personalizada',
    category: 'acessorios',
    categoryLabel: 'Acessórios e Mesa Posta',
    catalogPage: 9,
    image: './assets/products/mascara-dormir.webp?v=4k',
    dimensions: 'Anatômica com elástico confortável',
    fabric: 'Neoprene macio sublimado',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Brinde leve e funcional para viagens, retiros, hotelaria, eventos de bem-estar, formaturas e kits de boas-noites.',
    note: 'Confirme no WhatsApp a condição especial acima de 200 unidades.',
    options: [
      { label: '10 a 49 unidades', shortLabel: '10–49 un.', price: 14.9, minQty: 10, maxQty: 49, unitSuffix: '/un.' },
      { label: '50 a 99 unidades', shortLabel: '50–99 un.', price: 12.9, minQty: 50, maxQty: 99, unitSuffix: '/un.' },
      { label: '100 a 199 unidades', shortLabel: '100–199 un.', price: 10.9, minQty: 100, maxQty: 199, unitSuffix: '/un.' },
      { label: 'A partir de 200 unidades (ref. catálogo)', shortLabel: '200+ un.', price: 11.9, minQty: 200, maxQty: null, unitSuffix: '/un.' },
    ],
  },
  {
    id: 'necessaire-16x25',
    name: 'Nécessaire Slim Personalizada 16x25 cm',
    category: 'acessorios',
    categoryLabel: 'Acessórios e Mesa Posta',
    catalogPage: 9,
    image: './assets/products/necessaire-16x25.webp?v=4k',
    dimensions: '16 x 25 cm',
    fabric: 'Oxford 100% Poliéster + Nylon 600',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Permite personalizar nomes individuais de formandos, madrinhas ou colaboradores mantendo o padrão visual do evento.',
    options: stdTiers(27.9, 25.9, 23.9, 21.9, 20.9),
  },
  {
    id: 'necessaire-box-8x11x22',
    name: 'Nécessaire Box Estruturada 8x11x22 cm',
    category: 'acessorios',
    categoryLabel: 'Acessórios e Mesa Posta',
    catalogPage: 9,
    image: './assets/products/necessaire-box-8x11x22.webp?v=4k',
    dimensions: '8 x 11 x 22 cm',
    fabric: 'Oxford 100% Poliéster + Nylon 600',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Formato box tridimensional com maior volume interno para cosméticos, higiene pessoal, viagens e estojos corporativos.',
    options: stdTiers(32.9, 30.9, 27.9, 25.9, 23.9),
  },
  {
    id: 'sousplat-guardanapo',
    name: 'Conjunto Sousplat + Guardanapo Personalizado',
    category: 'acessorios',
    categoryLabel: 'Acessórios e Mesa Posta',
    catalogPage: 9,
    image: './assets/products/sousplat-guardanapo.webp?v=4k',
    dimensions: 'Capa de sousplat 35 x 35 cm + Guardanapo 50 x 40 cm',
    fabric: 'Tecido Oxford 100% Poliéster',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 conjuntos',
    pricingMode: 'tiers',
    summary: 'Mesa posta personalizada com brasão, logotipo ou estampa temática para pousadas, chalés, restaurantes, casamentos e jantares.',
    options: stdTiers(16.9, 15.9, 14.9, 13.9, 12.9, '/conj.'),
  },

  // PÁGINA 10: KITS HIGIENIZAÇÃO DE ESTOFADOS
  {
    id: 'kit-estofados-1',
    name: 'Kit 1: Higienização de Estofados (5 Toalhas)',
    category: 'kits',
    categoryLabel: 'Kits Higienização',
    catalogPage: 10,
    image: './assets/products/kit-estofados-1.webp?v=4k',
    dimensions: '4 toalhas (0,80 x 1,35 m) + 1 toalha grande (1,40 x 3,00 m)',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 1,
    minOrderLabel: 'Valor por kit completo',
    pricingMode: 'kits',
    summary: 'Kit profissional de forração e proteção de piso com a sua logomarca para elevar a apresentação do atendimento na casa do cliente.',
    options: [
      { label: 'Kit 1 completo (5 toalhas personalizadas)', shortLabel: 'Kit 5 peças', price: 420.0, minQty: 1, maxQty: null, unitSuffix: '/kit' },
    ],
  },
  {
    id: 'kit-estofados-2',
    name: 'Kit 2: Higienização de Estofados (2 Toalhas 1,40x3,00m)',
    category: 'kits',
    categoryLabel: 'Kits Higienização',
    catalogPage: 10,
    image: './assets/products/kit-estofados-2.webp?v=4k',
    dimensions: '2 toalhas grandes (1,40 x 3,00 m)',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 1,
    minOrderLabel: 'Valor por kit completo',
    pricingMode: 'kits',
    summary: 'Par de mantas técnicas de 3 metros com estampa institucional nítida para cobertura ampla em serviços de limpeza e impermeabilização.',
    options: [
      { label: 'Kit 2 completo (2 toalhas 1,40 x 3,00 m)', shortLabel: 'Kit 2 mantas', price: 450.0, minQty: 1, maxQty: null, unitSuffix: '/kit' },
    ],
  },
  {
    id: 'kit-estofados-3',
    name: 'Kit 3: Higienização de Estofados Master (2,50x3,00m)',
    category: 'kits',
    categoryLabel: 'Kits Higienização',
    catalogPage: 10,
    image: './assets/products/kit-estofados-3.webp?v=4k',
    dimensions: '2 toalhas (0,80 x 1,35 m) + 1 toalha extra grande (2,50 x 3,00 m)',
    fabric: 'Microfibra Felpuda Lisa (80% Poliéster, 20% Poliamida #197 G/M²)',
    minOrder: 1,
    minOrderLabel: 'Valor por kit completo',
    pricingMode: 'kits',
    summary: 'Inclui tapete atoalhado extra largo de 2,50 x 3,00 m para sofás retráteis de grande porte, somado a duas toalhas auxiliares.',
    options: [
      { label: 'Kit 3 completo (2 auxiliares + 1 manta 2,50 x 3,00 m)', shortLabel: 'Kit Master', price: 500.0, minQty: 1, maxQty: null, unitSuffix: '/kit' },
    ],
  },

  // PÁGINA 11: CAMISETAS E FARDAMENTOS
  {
    id: 'camiseta-basica-curta',
    name: 'Camiseta Dryfit Básica Manga Curta',
    category: 'camisetas',
    categoryLabel: 'Camisetas e Fardamentos',
    catalogPage: 11,
    image: './assets/products/camiseta-basica-curta.webp?v=4k',
    dimensions: 'Grades Infantil (2 ao 16), Adulto e BabyLook (PP ao G2)',
    fabric: 'Tecido Dryfit Liso ou Dryfit Colmeia',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Camiseta gola redonda com sublimação total frente, costas e mangas para corridas, formandos, torcidas e uniformes de equipe.',
    options: shirtTiers(),
  },
  {
    id: 'camiseta-gola-v',
    name: 'Camiseta Dryfit Gola V Manga Curta',
    category: 'camisetas',
    categoryLabel: 'Camisetas e Fardamentos',
    catalogPage: 11,
    image: './assets/products/camiseta-gola-v.webp?v=4k',
    dimensions: 'Grades Infantil (2 ao 16), Adulto e BabyLook (PP ao G2)',
    fabric: 'Tecido Dryfit Liso ou Dryfit Colmeia',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Acabamento esportivo em gola V com respirabilidade e liberdade total para patrocinadores, nomes e numeração.',
    options: shirtTiers(),
  },
  {
    id: 'camiseta-raglan',
    name: 'Camiseta Dryfit Raglan Manga Curta',
    category: 'camisetas',
    categoryLabel: 'Camisetas e Fardamentos',
    catalogPage: 11,
    image: './assets/products/camiseta-raglan.webp?v=4k',
    dimensions: 'Grades Infantil (2 ao 16), Adulto e BabyLook (PP ao G2)',
    fabric: 'Tecido Dryfit Liso ou Dryfit Colmeia',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Recorte diagonal raglan nos ombros que valoriza combinações contrastantes entre tronco e mangas e melhora a mobilidade.',
    options: shirtTiers(),
  },
  {
    id: 'camiseta-manga-longa',
    name: 'Camiseta Dryfit Básica Manga Longa',
    category: 'camisetas',
    categoryLabel: 'Camisetas e Fardamentos',
    catalogPage: 11,
    image: './assets/products/camiseta-manga-longa.webp?v=4k',
    dimensions: 'Grades Infantil (2 ao 16), Adulto e BabyLook (PP ao G2)',
    fabric: 'Tecido Dryfit Liso ou Dryfit Colmeia',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 unidades',
    pricingMode: 'tiers',
    summary: 'Proteção de braços inteiros com estampa contínua nas mangas para pesca, ciclismo, equipes externas, trilhas e eventos outdoor.',
    options: shirtTiers(),
  },
  {
    id: 'fardamento-esportivo',
    name: 'Fardamento Esportivo Personalizado (Kit)',
    category: 'camisetas',
    categoryLabel: 'Camisetas e Fardamentos',
    catalogPage: 11,
    image: './assets/products/fardamento-esportivo.webp?v=4k',
    dimensions: 'Grades Infantil, Adulto e BabyLook (consultar combinação)',
    fabric: 'Tecido Dryfit Liso ou Dryfit Colmeia',
    minOrder: 10,
    minOrderLabel: 'Pedido mínimo: 10 kits',
    pricingMode: 'kits',
    summary: 'Conjunto completo de uniforme esportivo com escudo, patrocinadores e numeração individual, com opção de sacochila do time.',
    options: [
      { label: 'Camiseta + Bermuda', shortLabel: 'Camiseta + Bermuda', price: 90.0, minQty: 10, maxQty: null, unitSuffix: '/kit' },
      { label: 'Camiseta + Bermuda + Sacochila', shortLabel: 'Kit + Sacochila', price: 105.0, minQty: 10, maxQty: null, unitSuffix: '/kit' },
    ],
  },

  // PÁGINA 12: TELAS E QUADROS
  {
    id: 'tela-personalizada',
    name: 'Tela Personalizada para Borda Infinita',
    category: 'quadros',
    categoryLabel: 'Telas e Quadros',
    catalogPage: 12,
    image: './assets/products/tela-personalizada.webp?v=4k',
    dimensions: '14 formatos disponíveis (de 30x60 cm até 80x160 cm)',
    fabric: 'Tecido sublimado em alta definição para fixação com velcro',
    minOrder: 1,
    minOrderLabel: 'Produção sob encomenda por tamanho',
    pricingMode: 'sizes',
    summary: 'Tela avulsa intercambiável para quem já possui moldura estilo borda infinita preparada para velcro e deseja trocar a arte do ambiente.',
    note: 'Necessita de uma moldura estilo borda infinita preparada para velcro.',
    options: [
      { label: '40 x 60 cm', shortLabel: '40x60 cm', price: 54.9, unitSuffix: '/peça' },
      { label: '50 x 70 cm', shortLabel: '50x70 cm', price: 64.9, unitSuffix: '/peça' },
      { label: '60 x 80 cm', shortLabel: '60x80 cm', price: 74.9, unitSuffix: '/peça' },
      { label: '70 x 90 cm', shortLabel: '70x90 cm', price: 84.9, unitSuffix: '/peça' },
      { label: '80 x 100 cm', shortLabel: '80x100 cm', price: 94.9, unitSuffix: '/peça' },
      { label: '90 x 110 cm', shortLabel: '90x110 cm', price: 104.9, unitSuffix: '/peça' },
      { label: '30 x 60 cm', shortLabel: '30x60 cm', price: 54.9, unitSuffix: '/peça' },
      { label: '40 x 80 cm', shortLabel: '40x80 cm', price: 64.9, unitSuffix: '/peça' },
      { label: '50 x 100 cm', shortLabel: '50x100 cm', price: 79.9, unitSuffix: '/peça' },
      { label: '60 x 120 cm', shortLabel: '60x120 cm', price: 94.9, unitSuffix: '/peça' },
      { label: '30 x 90 cm', shortLabel: '30x90 cm', price: 64.9, unitSuffix: '/peça' },
      { label: '40 x 120 cm', shortLabel: '40x120 cm', price: 84.9, unitSuffix: '/peça' },
      { label: '50 x 150 cm', shortLabel: '50x150 cm', price: 104.9, unitSuffix: '/peça' },
      { label: '80 x 160 cm', shortLabel: '80x160 cm', price: 124.9, unitSuffix: '/peça' },
    ],
  },
  {
    id: 'quadros-personalizados',
    name: 'Quadro Personalizado Completo Borda Infinita',
    category: 'quadros',
    categoryLabel: 'Telas e Quadros',
    catalogPage: 12,
    image: './assets/products/quadros-personalizados.webp?v=4k',
    dimensions: '14 formatos disponíveis (de 30x60 cm até 80x160 cm)',
    fabric: 'Estrutura com borda infinita + tela sublimada fixada com velcro',
    minOrder: 1,
    minOrderLabel: 'Produção sob encomenda por tamanho',
    pricingMode: 'sizes',
    summary: 'Quadro completo pronto para instalar em escritórios, salas, recepções e residências, permitindo substituir apenas a tela no futuro.',
    options: [
      { label: '40 x 60 cm', shortLabel: '40x60 cm', price: 149.9, unitSuffix: '/peça' },
      { label: '50 x 70 cm', shortLabel: '50x70 cm', price: 179.9, unitSuffix: '/peça' },
      { label: '60 x 80 cm', shortLabel: '60x80 cm', price: 209.9, unitSuffix: '/peça' },
      { label: '70 x 90 cm', shortLabel: '70x90 cm', price: 239.9, unitSuffix: '/peça' },
      { label: '80 x 100 cm', shortLabel: '80x100 cm', price: 269.9, unitSuffix: '/peça' },
      { label: '90 x 110 cm', shortLabel: '90x110 cm', price: 299.9, unitSuffix: '/peça' },
      { label: '30 x 60 cm', shortLabel: '30x60 cm', price: 149.9, unitSuffix: '/peça' },
      { label: '40 x 80 cm', shortLabel: '40x80 cm', price: 179.9, unitSuffix: '/peça' },
      { label: '50 x 100 cm', shortLabel: '50x100 cm', price: 229.9, unitSuffix: '/peça' },
      { label: '60 x 120 cm', shortLabel: '60x120 cm', price: 269.9, unitSuffix: '/peça' },
      { label: '30 x 90 cm', shortLabel: '30x90 cm', price: 179.9, unitSuffix: '/peça' },
      { label: '40 x 120 cm', shortLabel: '40x120 cm', price: 239.9, unitSuffix: '/peça' },
      { label: '50 x 150 cm', shortLabel: '50x150 cm', price: 299.9, unitSuffix: '/peça' },
      { label: '80 x 160 cm', shortLabel: '80x160 cm', price: 359.9, unitSuffix: '/peça' },
    ],
  },
];

export interface ScarfScaleItem {
  productId: string;
  label: string;
  shape: 'square' | 'scarf' | 'triangle';
  widthCm: number;
  heightCm: number;
  startPrice: number;
  color: string;
}

export const SCARF_SCALE_ITEMS: ScarfScaleItem[] = [
  { productId: 'lenco-40x40', label: '40 x 40 cm', shape: 'square', widthCm: 40, heightCm: 40, startPrice: 18.9, color: '#F28F6B' },
  { productId: 'lenco-50x50', label: '50 x 50 cm', shape: 'square', widthCm: 50, heightCm: 50, startPrice: 20.9, color: '#E66E36' },
  { productId: 'lenco-60x60', label: '60 x 60 cm', shape: 'square', widthCm: 60, heightCm: 60, startPrice: 23.9, color: '#D9A443' },
  { productId: 'lenco-70x70', label: '70 x 70 cm', shape: 'square', widthCm: 70, heightCm: 70, startPrice: 25.9, color: '#2F6F7E' },
  { productId: 'lenco-90x90', label: '90 x 90 cm', shape: 'square', widthCm: 90, heightCm: 90, startPrice: 29.9, color: '#1F3A52' },
  { productId: 'lenco-30x160', label: 'Echarpe 30 x 160 cm', shape: 'scarf', widthCm: 30, heightCm: 160, startPrice: 31.9, color: '#E09F24' },
  { productId: 'bandana-diagonal', label: 'Bandana 90x90x127 cm', shape: 'triangle', widthCm: 90, heightCm: 90, startPrice: 25.9, color: '#C94A29' },
];

export interface ShirtSizeTable {
  id: 'infantil' | 'adulto' | 'babylook';
  title: string;
  note?: string;
  sizes: string[];
  altura: number[];
  largura: number[];
}

export const SHIRT_SIZE_TABLES: ShirtSizeTable[] = [
  {
    id: 'infantil',
    title: 'Infantil',
    sizes: ['2', '4', '6', '8', '10', '12', '14', '16'],
    altura: [42, 47, 51, 56, 59, 63, 68, 71],
    largura: [29, 33, 36, 39, 42, 44, 48, 51],
  },
  {
    id: 'adulto',
    title: 'Adulto Unissex',
    sizes: ['PP', 'P', 'M', 'G', 'GG', 'G2'],
    altura: [71, 76, 79, 80, 83, 87],
    largura: [52, 54, 56, 58, 60, 64],
  },
  {
    id: 'babylook',
    title: 'BabyLook',
    note: 'Medidas conforme tabela do Catálogo 2026. Confirme a grade ideal com o atendimento antes da produção.',
    sizes: ['PP', 'P', 'M', 'G', 'GG', 'G2'],
    altura: [45, 48, 51, 54, 57, 59],
    largura: [65, 67, 69, 71, 73, 77],
  },
];

export interface SlidingShowcaseCard {
  productId: string;
  title: string;
  tag: string;
  image: string;
  priceHint: string;
}

export const RIBBON_ROW_PRAIA: SlidingShowcaseCard[] = [
  { productId: 'canga-personalizada', title: 'Canga Four Way 85x135', tag: 'Praia & Resorts', image: './assets/products/canga-personalizada.webp?v=4k', priceHint: 'A partir de R$ 37,90' },
  { productId: 'toalha-personalizada', title: 'Toalhas de Praia & Banho', tag: 'Microfibra #197 G/M²', image: './assets/products/toalha-personalizada.webp?v=4k', priceHint: 'A partir de R$ 36,90' },
  { productId: 'poncho-infantil', title: 'Ponchos Infantil & Adulto', tag: 'Piscina & Surf', image: './assets/products/hero-ponchos.webp?v=4k', priceHint: 'A partir de R$ 59,90' },
  { productId: 'bolsa-bolsos-laterais-65x65', title: 'Bolsas Estruturadas Oxford', tag: 'Verão & Eventos', image: './assets/products/bolsa-35x37.webp?v=4k', priceHint: 'A partir de R$ 31,90' },
  { productId: 'canga-atoalhada', title: 'Canga Atoalhada Dupla Face', tag: 'Frente + Costas', image: './assets/products/canga-atoalhada.webp?v=4k', priceHint: 'A partir de R$ 52,90' },
  { productId: 'toalha-capa-cadeira', title: 'Capa de Espreguiçadeira', tag: 'Com Franjas', image: './assets/products/toalha-capa-cadeira.webp?v=4k', priceHint: 'A partir de R$ 55,90' },
];

export const RIBBON_ROW_CORPORATIVO: SlidingShowcaseCard[] = [
  { productId: 'lenco-90x90', title: 'Lenços & Echarpes Four Way', tag: '7 Medidas', image: './assets/products/lenco-50x50.webp?v=4k', priceHint: 'A partir de R$ 18,90' },
  { productId: 'camiseta-basica-curta', title: 'Camisetas & Kits Dryfit', tag: 'Equipes & Corridas', image: './assets/products/camiseta-basica-curta.webp?v=4k', priceHint: 'A partir de R$ 39,90' },
  { productId: 'necessaire-16x25', title: 'Nécessaires com Nome', tag: 'Formaturas & RH', image: './assets/products/hero-acessorios.webp?v=4k', priceHint: 'A partir de R$ 20,90' },
  { productId: 'sacochila-30x40', title: 'Kits, Sacochilas & Ecobags', tag: 'Feiras & Hotelaria', image: './assets/products/hero-kits.webp?v=4k', priceHint: 'A partir de R$ 10,90' },
  { productId: 'quadros-personalizados', title: 'Telas & Quadros Borda Infinita', tag: '14 Formatos', image: './assets/products/quadros-personalizados.webp?v=4k', priceHint: 'A partir de R$ 54,90' },
  { productId: 'kit-estofados-3', title: 'Kits Higienização de Estofados', tag: 'Linha Profissional', image: './assets/products/kit-estofados-3.webp?v=4k', priceHint: 'Kits de R$ 420 a R$ 500' },
];

export function formatBRL(value: number): string {
  const formatted = value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `R$ ${formatted}`;
}

export function getLowestPrice(product: CatalogProduct): ProductOption {
  return product.options.reduce((lowest, opt) => (opt.price < lowest.price ? opt : lowest), product.options[0]);
}

export function resolveOptionForQuantity(product: CatalogProduct, quantity: number): {
  option: ProductOption;
  effectiveQty: number;
  totalEstimate: number;
} {
  const effectiveQty = Math.max(product.minOrder, Math.round(quantity || product.minOrder));
  if (product.pricingMode !== 'tiers') {
    const opt = product.options[0];
    return { option: opt, effectiveQty, totalEstimate: opt.price * effectiveQty };
  }
  let matched = product.options[0];
  for (const opt of product.options) {
    const min = opt.minQty ?? product.minOrder;
    const max = opt.maxQty ?? Infinity;
    if (effectiveQty >= min && effectiveQty <= max) {
      matched = opt;
      break;
    }
    if (effectiveQty >= min) {
      matched = opt;
    }
  }
  return {
    option: matched,
    effectiveQty,
    totalEstimate: Number((matched.price * effectiveQty).toFixed(2)),
  };
}

export function buildProductWhatsAppUrl(
  product: CatalogProduct,
  selectedOptionIndex = 0,
  customQuantity?: number,
): string {
  const safeIndex = Math.max(0, Math.min(selectedOptionIndex, product.options.length - 1));
  let option = product.options[safeIndex];
  let qtyNote = option.label;

  if (typeof customQuantity === 'number' && Number.isFinite(customQuantity) && customQuantity > 0) {
    if (product.pricingMode === 'tiers') {
      const resolved = resolveOptionForQuantity(product, customQuantity);
      option = resolved.option;
      qtyNote = `${resolved.effectiveQty} unidades (${option.label})`;
    } else {
      const q = Math.max(product.minOrder, Math.round(customQuantity));
      qtyNote = `${option.label} | Quantidade: ${q}`;
    }
  }

  const priceStr = `${formatBRL(option.price)}${option.unitSuffix}`;
  const message =
    `Olá, equipe FFDECORARU! Vim pelo site e gostaria de atendimento personalizado para:\n` +
    `• Produto: ${product.name}\n` +
    `• Medida/Formato: ${product.dimensions}\n` +
    `• Opção/Faixa: ${qtyNote} (ref. catálogo ${priceStr})\n` +
    `Podemos alinhar a estampa personalizada e o prazo?`;

  return `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(customContext?: string): string {
  const message =
    customContext ??
    'Olá, equipe FFDECORARU! Vim pelo site e gostaria de um orçamento personalizado de brindes e produtos estampados.';
  return `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
