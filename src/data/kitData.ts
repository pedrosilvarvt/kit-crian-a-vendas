export interface ActivitySample {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface KitModule {
  id: string;
  iconName: 'pencil' | 'letters' | 'pen' | 'sparkles' | 'palette';
  title: string;
  description: string;
  image: string;
}

export interface HowItWorksStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export const ASSETS = {
  comboHero: '/assets/aistudio/hero_combo_wpd6Frb.png',
  comboOffer: '/assets/aistudio/hero_combo_wpd6Frb.png',
  paymentMethodsLarge: '/assets/aistudio/FORMAS-DE-PAGAMENTO-1024x145_75f537c0.png',
  guaranteeSeal: '/assets/aistudio/Selo9_7Dias_0.75x-300x300_2cb6aeb6.png',
  footerPaymentStrip: '/assets/aistudio/pagamento.png02_e8dd0223.png',
  footerSecuritySeal: '/assets/aistudio/garantia-360-slim_b7d65462.png',
} as const;

export const CHECKOUT_BASE_URL = 'https://pay.atividadescursiva.com/combo-de-caligrafia';
export const WHATSAPP_URL = 'https://wa.link/8fze64';

export function buildCheckoutUrl(): string {
  if (typeof window === 'undefined') {
    return CHECKOUT_BASE_URL;
  }

  try {
    const targetUrl = new URL(CHECKOUT_BASE_URL);
    const currentParams = new URLSearchParams(window.location.search);
    const trackingKeys = [
      'utm_source',
      'utm_campaign',
      'utm_term',
      'utm_medium',
      'utm_content',
      'utm_pixel',
      'utm_yever',
      'gclid',
      'fbclid',
    ];

    for (const key of trackingKeys) {
      const value = currentParams.get(key);
      if (value) {
        targetUrl.searchParams.set(key, value);
      }
    }

    return targetUrl.toString();
  } catch {
    return CHECKOUT_BASE_URL;
  }
}

export const BENEFITS_LIST: string[] = [
  'Escrita mais rápida e legível',
  'Aumento da concentração e foco',
  'Acelera o desenvolvimento da coordenação motora',
  'Melhor capacidade de raciocínio',
  'Ajuda no desenvolvimento da fala',
];

export const ACTIVITY_SAMPLES: ActivitySample[] = [
  {
    id: 'sample-1',
    src: '/assets/aistudio/035d5785ba7642a68a95e8fb17849d31ajKZlyi9kWVGjuxh-21_8596fb15.png',
    alt: 'Atividade de traçado maiúsculo cursivo da letra A',
    caption: 'Traçado Maiúsculo — Pauta guiada com pontilhado',
  },
  {
    id: 'sample-2',
    src: '/assets/aistudio/035d5785ba7642a68a95e8fb17849d31ajKZlyi9kWVGjuxh-31_7ee80be1.png',
    alt: 'Atividade de traçado minúsculo cursivo da letra a',
    caption: 'Traçado Minúsculo — Movimento contínuo na pauta',
  },
  {
    id: 'sample-3',
    src: '/assets/aistudio/bfd126664c66485d9610364834c90030ncw0SgvZwjKKCTdV-21_e3975584.png',
    alt: 'Atividade ilustrada de formação de sílabas e palavras',
    caption: 'Silabário e Vocabulário — Associação visual e escrita',
  },
  {
    id: 'sample-4',
    src: '/assets/aistudio/bfd126664c66485d9610364834c90030ncw0SgvZwjKKCTdV-91_95f91c89.png',
    alt: 'Atividade de fixação com frases em letra cursiva',
    caption: 'Frases Cursivas — Fluidez e ritmo na linha',
  },
  {
    id: 'sample-5',
    src: '/assets/aistudio/8d88551811c54338ddd3e7f2dd72c400dy17pK7x5h3SNjfq-31_00bef889.png',
    alt: 'Atividade lúdica de produção de frases com imagens',
    caption: 'Produção de Frases — Criação guiada por ilustrações',
  },
  {
    id: 'sample-6',
    src: '/assets/aistudio/8d88551811c54338ddd3e7f2dd72c400dy17pK7x5h3SNjfq-211_a4e62e77.png',
    alt: 'Atividade de coordenação motora fina e pré-caligrafia',
    caption: 'Coordenação Motora — Firmeza dos dedos e mãos',
  },
];

export const KIT_MODULES: KitModule[] = [
  {
    id: 'caderno-pratico',
    iconName: 'pencil',
    title: 'Caderno Prático',
    description: 'Atividades para firmar o traçado e escrever com mais ritmo e fluidez.',
    image: '/assets/aistudio/mock-00058-5-600x600_36ebb43f.png',
  },
  {
    id: 'silabario-cursivo',
    iconName: 'letters',
    title: 'Silabário Cursivo',
    description: 'Desenvolve a leitura e escrita com mais segurança.',
    image: '/assets/aistudio/mock-00058-4-600x600_3074417b.png',
  },
  {
    id: 'frases-cursivas',
    iconName: 'pen',
    title: 'Frases Cursivas',
    description: 'Melhorar fluidez do traçado e aprimorar a legibilidade da escrita.',
    image: '/assets/aistudio/mock-00058-1-600x600_a10cde95.png',
  },
  {
    id: 'producao-de-frases',
    iconName: 'sparkles',
    title: 'Produção de Frases',
    description: 'Estimula a imaginação e o vocabulário de forma divertida.',
    image: '/assets/aistudio/mock-00058-2-600x600_e7403a58.png',
  },
  {
    id: 'coordenacao-motora',
    iconName: 'palette',
    title: 'Coordenação Motora',
    description: 'Fortalecem os músculos das mãos e dedos, essenciais para uma escrita firme e bonita.',
    image: '/assets/aistudio/mock-00058-3-600x600_e8c0b0a8.png',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: 'whatsapp-delivery',
    stepNumber: '01',
    title: 'Chega no WhatsApp',
    description:
      'Após efetuar o pagamento você receberá o acesso via WhatsApp a todo material para poder baixá-lo.',
    image: '/assets/aistudio/Design-sem-nome-2_cec7e8c3.png',
  },
  {
    id: 'download-print',
    stepNumber: '02',
    title: 'Baixe as atividades',
    description: 'Baixe para seu PC ou celular, você pode imprimir quantas vezes desejar.',
    image: '/assets/aistudio/Design-sem-nome-3_75f10d00.png',
  },
  {
    id: 'practice-together',
    stepNumber: '03',
    title: 'Realizar as atividades',
    description:
      'Mão na massa, é hora de realizá-las com o seu pequeno(a)! Boa diversão, realize as atividades no seu tempo.',
    image: '/assets/aistudio/Design-sem-nome-4_feaf2435.png',
  },
];

export const OFFER_INCLUDED_ITEMS: string[] = [
  'Caderno do Alfabeto',
  'Caderno de Caligrafia Cursiva',
  'Caderno de Sílabas Simples',
  'Caderno de Produção de Texto',
  'Caderno de Produção de Frases',
  'Caderno de Coordenação Motora',
];

export const OFFER_EXTRA_ITEMS: string[] = [
  'Suporte no WhatsApp',
  'Acesso Vitalício ao Material',
  'Renovação de Conteúdo Gratuito',
];
