export const products = [
  // Flamengo
  {
    id: 1,
    name: 'Copo Térmico Flamengo - 450ml',
    category: 'flamengo',
    images: [
      '/images/products/flamengo.png'
    ],
    colors: [
      { name: 'Rubro-Negro', hex: '#E31937' },
      { name: 'Preto', hex: '#000000' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Mais Vendido',
    rating: 4.9,
    soldOut: false,
    bestSeller: true,
    description: 'Copo térmico oficial do Flamengo com isolamento duplo em aço inoxidável. Mantém bebidas quentes por até 6 horas e frias por até 12 horas.'
  },
  {
    id: 2,
    name: 'Copo Térmico Flamengo - Kit 3 Cores',
    category: 'flamengo',
    images: [
      '/images/products/flamengo-colors.png'
    ],
    colors: [
      { name: 'Branco', hex: '#FFFFFF' },
      { name: 'Preto', hex: '#000000' },
      { name: 'Vermelho', hex: '#E31937' }
    ],
    price: 249.90,
    oldPrice: 389.90,
    installments: 6,
    badge: 'Kit Especial',
    rating: 5.0,
    soldOut: false,
    bestSeller: true,
    description: 'Kit com 3 copos térmicos do Flamengo em cores diferentes. Perfeito para presentear ou colecionar!'
  },
  
  // Vasco
  {
    id: 3,
    name: 'Copo Térmico Vasco - 450ml',
    category: 'vasco',
    images: [
      '/images/products/vasco.png'
    ],
    colors: [
      { name: 'Preto e Branco', hex: '#000000' },
      { name: 'Cruz de Malta', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Lançamento',
    rating: 4.8,
    soldOut: false,
    bestSeller: false,
    description: 'Copo térmico oficial do Vasco da Gama com isolamento duplo em aço inoxidável. Mantém bebidas quentes por até 6 horas e frias por até 12 horas.'
  },
  
  // Cruzeiro - ATUALIZADO COM NOVA IMAGEM
  {
    id: 5,
    name: 'Copo Térmico Cruzeiro - 450ml',
    category: 'cruzeiro',
    images: [
      '/images/products/cruzeiro-new.png'
    ],
    colors: [
      { name: 'Azul Celeste', hex: '#003DA5' },
      { name: 'Prata', hex: '#C0C0C0' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Novo',
    rating: 4.7,
    soldOut: false,
    bestSeller: true,
    description: 'Copo térmico oficial do Cruzeiro Esporte Clube. Design elegante com isolamento térmico premium.'
  },
  
  // Internacional - ATUALIZADO COM NOVA IMAGEM
  {
    id: 6,
    name: 'Copo Térmico Internacional - 450ml',
    category: 'internacional',
    images: [
      '/images/products/internacional-new.png'
    ],
    colors: [
      { name: 'Branco', hex: '#FFFFFF' },
      { name: 'Vermelho', hex: '#D00000' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Novo',
    rating: 4.8,
    soldOut: false,
    bestSeller: false,
    description: 'Copo térmico oficial do Sport Club Internacional. Qualidade premium para colorados apaixonados.'
  },
  
  // Seleção Brasileira
  {
    id: 7,
    name: 'Copo Térmico Stanley - Seleção Brasileira',
    category: 'selecao',
    images: [
      '/images/products/selecao.png'
    ],
    colors: [
      { name: 'Amarelo Brasil', hex: '#FFDF00' },
      { name: 'Verde e Amarelo', hex: '#009C3B' }
    ],
    price: 149.90,
    oldPrice: 199.90,
    installments: 4,
    badge: 'Stanley Original',
    rating: 5.0,
    soldOut: false,
    bestSeller: true,
    description: 'Copo térmico Stanley oficial da Seleção Brasileira. Qualidade premium da marca líder mundial em produtos térmicos.'
  },
  
  // PRODUTOS ESGOTADOS
  {
    id: 13,
    name: 'Copo Térmico Palmeiras - 450ml',
    category: 'palmeiras',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Verde', hex: '#006437' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 4.9,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico oficial do Palmeiras. PRODUTO ESGOTADO - Em breve nova remessa!'
  },
  {
    id: 14,
    name: 'Copo Térmico Corinthians - Bi Mundial',
    category: 'corinthians',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 4.9,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico Corinthians edição especial Bi Mundial. PRODUTO ESGOTADO!'
  },
  {
    id: 15,
    name: 'Copo Térmico Santos - 450ml',
    category: 'santos',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 4.8,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico oficial do Santos FC. PRODUTO ESGOTADO - Aguarde nova remessa!'
  },
  {
    id: 16,
    name: 'Copo Térmico São Paulo - 450ml',
    category: 'saopaulo',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Vermelho', hex: '#FF0000' },
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 4.9,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico oficial do São Paulo FC. PRODUTO ESGOTADO!'
  },
  {
    id: 17,
    name: 'Copo Térmico Grêmio - 450ml',
    category: 'gremio',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Azul', hex: '#0066CC' },
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 4.8,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico oficial do Grêmio FBPA. PRODUTO ESGOTADO - Em breve!'
  },
  {
    id: 18,
    name: 'Copo Térmico Atlético-MG - 450ml',
    category: 'atleticomg',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 89.90,
    oldPrice: 129.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 4.9,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico oficial do Atlético Mineiro. PRODUTO ESGOTADO!'
  },
  {
    id: 19,
    name: 'Copo Térmico Palmeiras - Edição Especial',
    category: 'palmeiras',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Verde', hex: '#006437' },
      { name: 'Dourado', hex: '#FFD700' }
    ],
    price: 99.90,
    oldPrice: 149.90,
    installments: 3,
    badge: 'Esgotado',
    rating: 5.0,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico Palmeiras edição especial com detalhes dourados. ESGOTADO!'
  },
  {
    id: 20,
    name: 'Copo Térmico Santos - Edição Pelé',
    category: 'santos',
    images: [
      '/images/products/esgotado.png'
    ],
    colors: [
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' }
    ],
    price: 129.90,
    oldPrice: 179.90,
    installments: 4,
    badge: 'Esgotado',
    rating: 5.0,
    soldOut: true,
    bestSeller: false,
    description: 'Copo térmico Santos edição especial Pelé. PRODUTO ESGOTADO - Edição Limitada!'
  }
];
