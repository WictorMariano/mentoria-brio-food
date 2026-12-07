export const siteConfig = {
  siteUrl: 'https://briovendas.vercel.app',
  siteName: 'BrioFood',
  title: 'BrioFood | Comunidade e mentoria para negócios locais alimentícios',
  description:
    'Entre na Comunidade BrioFood por R$ 35/mês ou na mentoria ao vivo. Conteúdo prático, marca, vendas e suporte para negócios locais alimentícios.',
  ogImage: '/images/gastronomia-briofood.png',
  checkoutUrl: '#planos',
  communityCheckoutUrl: 'https://pay.kiwify.com.br/eTXsgN6',
  mentorshipCheckoutUrl: 'https://pay.kiwify.com.br/PncZyOe',
  linkedinUrl: 'https://www.linkedin.com/in/celeste-lacerda-b640a719a/',
  instagramUrl: '#',
  supportEmail: '',
  locale: 'pt_BR',
}

export type IconName =
  | 'users'
  | 'chart'
  | 'sparkles'
  | 'trending'
  | 'bot'
  | 'video'
  | 'shoppingBag'
  | 'mapPin'
  | 'compass'
  | 'heart'
  | 'message'
  | 'search'
  | 'store'
  | 'repeat'
  | 'check'

export type DeliverableDemoType =
  | 'carrosseis'
  | 'aprimoramento'
  | 'videos'
  | 'biblioteca'

export type DeliverableFeatureItem = {
  id: string
  title: string
  description: string
  demoType: DeliverableDemoType
  images?: Array<{ src: string; alt: string }>
}

export const deliverables: Array<{
  number: string
  icon: IconName
  title: string
  titleAccent?: string
  description: string
  items: string[]
  image?: string
  imageAlt?: string
  logo?: string
  logoAlt?: string
  kicker?: string
  images?: Array<{ src: string; alt: string }>
  badge?: string
  featured?: boolean
  variant?: 'split' | 'features'
  featureItems?: DeliverableFeatureItem[]
  partner?: {
    name: string
    logo: string
    logoAlt: string
    headline: string
    text: string
  }
}> = [
  {
    number: '01',
    icon: 'shoppingBag',
    title: 'Site Cardápio Digital Delivery',
    titleAccent: 'Sem depender de aplicativos de\u00A0terceiro.',
    description:
      'Seu próprio canal de pedidos: site + cardápio digital delivery para vender pelo Instagram, WhatsApp e Google, com mais margem e sem ficar refém de aplicativos de terceiros.',
    items: ['Site do seu negócio', 'Cardápio digital delivery', 'Pedidos pelo seu canal'],
    featured: true,
    partner: {
      name: 'OrdemFlux',
      logo: '/images/partners/ordemflux.png',
      logoAlt: 'Logo OrdemFlux',
      headline: '3 meses grátis na mentoria',
      text:
        'Na mentoria ao vivo, você ganha 3 meses grátis do OrdemFlux. Depois, pode assinar o plano ou adquirir a ferramenta para sempre com uma compra única.',
    },
    images: [
      {
        src: '/images/cardapios-digitais/comida-japonesa.png',
        alt: 'Exemplo de cardápio digital delivery para restaurante japonês',
      },
      {
        src: '/images/cardapios-digitais/cardapio-acai.png',
        alt: 'Exemplo de cardápio digital delivery para açaíteria',
      },
      {
        src: '/images/cardapios-digitais/hamburgueria.png',
        alt: 'Exemplo de cardápio digital delivery para hamburgueria',
      },
    ],
  },
  {
    number: '02',
    icon: 'sparkles',
    title: 'Guia completo de IA',
    titleAccent: 'para o negócio alimentício.',
    description:
      'Módulo e aulas exclusivas para você usar inteligência artificial no dia a dia: melhorar fotos de produto, criar e editar vídeos, legendagem automática e acelerar as redes com prompts e artes prontas.',
    items: [
      'Melhora de imagens',
      'Criação e edição de vídeos',
      'Legendagem',
      'Biblioteca de prompts e artes',
    ],
    variant: 'features',
    kicker: 'Conteúdo exclusivo',
    images: [
      { src: '/images/base-epica/biblioteca/ref-01.jpg', alt: 'Arte de referência 1' },
      { src: '/images/base-epica/biblioteca/ref-02.jpg', alt: 'Arte de referência 2' },
      { src: '/images/base-epica/biblioteca/ref-03.jpg', alt: 'Arte de referência 3' },
      { src: '/images/base-epica/biblioteca/ref-04.jpg', alt: 'Arte de referência 4' },
      { src: '/images/base-epica/biblioteca/ref-05.jpg', alt: 'Arte de referência 5' },
      { src: '/images/base-epica/biblioteca/ref-06.jpg', alt: 'Arte de referência 6' },
      { src: '/images/base-epica/biblioteca/ref-07.jpg', alt: 'Arte de referência 7' },
      { src: '/images/base-epica/biblioteca/ref-08.jpg', alt: 'Arte de referência 8' },
      { src: '/images/base-epica/biblioteca/ref-09.jpg', alt: 'Arte de referência 9' },
      { src: '/images/base-epica/biblioteca/ref-10.jpg', alt: 'Arte de referência 10' },
      { src: '/images/base-epica/biblioteca/ref-11.jpg', alt: 'Arte de referência 11' },
      { src: '/images/base-epica/biblioteca/ref-12.jpg', alt: 'Arte de referência 12' },
      { src: '/images/base-epica/biblioteca/ref-13.jpg', alt: 'Arte de referência 13' },
    ],
    featureItems: [
      {
        id: 'carrosseis',
        title: 'Artes e carrosséis com IA',
        description: 'Aprenda a montar sequências e peças para publicar com cara profissional, alinhadas ao seu negócio.',
        demoType: 'carrosseis',
        images: [
          {
            src: '/images/base-epica/template-carrossel.png',
            alt: 'Exemplo de carrossel promocional para açaíteria',
          },
        ],
      },
      {
        id: 'aprimoramento',
        title: 'Aprimoramento de imagem',
        description: 'Melhore fotos de produto gastronômico com resultado profissional, sem visual genérico de IA.',
        demoType: 'aprimoramento',
        images: [
          {
            src: '/images/base-epica/gastro-antes.png',
            alt: 'Antes: foto simples do sanduíche',
          },
          {
            src: '/images/base-epica/gastro-depois.png',
            alt: 'Depois: foto profissional com luz e apetite de anúncio',
          },
        ],
      },
      {
        id: 'videos',
        title: 'Vídeos para o seu negócio',
        description: 'Crie, edite de forma automática e legende vídeos curtos para Reels, Stories e anúncios.',
        demoType: 'videos',
        images: [
          {
            src: '/images/base-epica/video-poster-acai.jpg',
            alt: 'Prévia de vídeo gastronômico: bowl de açaí',
          },
        ],
      },
      {
        id: 'biblioteca',
        title: 'Biblioteca de prompts e artes',
        description: 'Você recebe biblioteca de prompts e artes prontas para inspirar e acelerar a criação de conteúdo.',
        demoType: 'biblioteca',
        images: [
          { src: '/images/base-epica/biblioteca/ref-01.jpg', alt: 'Referência de arte 1' },
          { src: '/images/base-epica/biblioteca/ref-02.jpg', alt: 'Referência de arte 2' },
          { src: '/images/base-epica/biblioteca/ref-03.jpg', alt: 'Referência de arte 3' },
          { src: '/images/base-epica/biblioteca/ref-04.jpg', alt: 'Referência de arte 4' },
          { src: '/images/base-epica/biblioteca/ref-05.jpg', alt: 'Referência de arte 5' },
          { src: '/images/base-epica/biblioteca/ref-06.jpg', alt: 'Referência de arte 6' },
          { src: '/images/base-epica/biblioteca/ref-07.jpg', alt: 'Referência de arte 7' },
          { src: '/images/base-epica/biblioteca/ref-08.jpg', alt: 'Referência de arte 8' },
          { src: '/images/base-epica/biblioteca/ref-09.jpg', alt: 'Referência de arte 9' },
          { src: '/images/base-epica/biblioteca/ref-10.jpg', alt: 'Referência de arte 10' },
          { src: '/images/base-epica/biblioteca/ref-11.jpg', alt: 'Referência de arte 11' },
          { src: '/images/base-epica/biblioteca/ref-12.jpg', alt: 'Referência de arte 12' },
          { src: '/images/base-epica/biblioteca/ref-13.jpg', alt: 'Referência de arte 13' },
        ],
      },
    ],
  },
  {
    number: '03',
    icon: 'mapPin',
    title: 'Google Meu Negócio Pro',
    description:
      'Os participantes recebem suporte para configurar o Google Meu Negócio da forma correta e serem encontrados com mais facilidade por quem pesquisa perto de você.',
    items: [
      'Configuração correta do perfil',
      'Mais chances de ser encontrado no Google',
      'Suporte para deixar sua presença local profissional',
    ],
    image: '/images/google-meu-negocio/cartao-google.png',
    imageAlt: 'Google Meu Negócio Pro: configuração profissional para ser encontrado',
  },
]

export const menuDeliverySteps = [
  {
    number: '01',
    title: 'Crie seu cardápio',
    description: 'Cadastre produtos, preços e adicionais em poucos minutos.',
    tone: 'menu' as const,
  },
  {
    number: '02',
    title: 'Envie o link',
    description: 'Coloque na bio, status ou envie direto no WhatsApp.',
    tone: 'share' as const,
  },
  {
    number: '03',
    title: 'Receba pedidos organizados',
    description: 'Pedido chega no WhatsApp e no painel do restaurante.',
    tone: 'orders' as const,
  },
]

export const benefits: Array<{
  icon: IconName
  title: string
  description: string
}> = [
  {
    icon: 'compass',
    title: 'Clareza do próximo passo',
    description: 'Saiba o que priorizar agora, seja pelas aulas da comunidade ou pelo hotseat ao vivo.',
  },
  {
    icon: 'heart',
    title: 'Produto que desperta desejo',
    description: 'Crie ofertas e apresentações que as pessoas querem provar, fotografar e indicar.',
  },
  {
    icon: 'message',
    title: 'Conteúdo que vira movimento',
    description: 'Troque posts “bonitos e vazios” por comunicação que aquece e vende.',
  },
  {
    icon: 'chart',
    title: 'Mais lucro, não só volume',
    description: 'Melhore margem, ticket e recorrência sem depender só de aumentar o faturamento.',
  },
  {
    icon: 'store',
    title: 'Canais próprios mais fortes',
    description: 'Reduza a dependência de marketplace e fortaleça Instagram, WhatsApp e presença local.',
  },
  {
    icon: 'users',
    title: 'Aprendizado com quem vive o jogo',
    description: 'Veja experiências reais de outros negócios e aplique o que funciona na sua operação.',
  },
]

export const calls = [
  {
    number: '01',
    title: 'Diagnóstico e posicionamento',
    description:
      'Enxergue onde sua marca está hoje, o que te diferencia e onde está a maior oportunidade de crescer.',
    topics: ['Diagnóstico da marca', 'Público e concorrência', 'Percepção de valor'],
    task: 'Mapear posicionamento, concorrentes e pontos fortes do negócio.',
  },
  {
    number: '02',
    title: 'Produto campeão e pesquisa',
    description:
      'Defina produtos com mais potencial de desejo, conteúdo e venda, sem chute e sem moda vazia.',
    topics: ['Pesquisa de mercado', 'Produto autoral', 'Oferta e apresentação'],
    task: 'Escolher ou desenvolver um produto com potencial de destaque.',
  },
  {
    number: '03',
    title: 'Story Copy e conteúdo que vende',
    description:
      'Monte sequências de Stories que aquecem, criam desejo e pedem a compra de forma natural.',
    topics: ['Sequências de Stories', 'Bastidores', 'Desejo e prova social'],
    task: 'Publicar uma sequência de Stories com intenção de venda.',
  },
  {
    number: '04',
    title: 'Vídeos orgânicos e crescimento',
    description:
      'Transforme a rotina do negócio em Reels que aumentam alcance, reconhecimento e movimento.',
    topics: ['Ganchos para Reels', 'Conteúdo de produto', 'Frequência'],
    task: 'Produzir e publicar uma sequência de vídeos curtos.',
  },
  {
    number: '05',
    title: 'Influenciadores, comunidade e buzz',
    description:
      'Crie ações locais com clientes e microinfluenciadores para gerar prova social e conversa.',
    topics: ['Microinfluenciadores', 'Collabs locais', 'Experiências presenciais'],
    task: 'Montar uma ação com cliente, parceiro ou influenciador local.',
  },
  {
    number: '06',
    title: 'Presença digital e plano de 90 dias',
    description:
      'Feche a jornada com canais próprios, Google e um plano claro para continuar crescendo com direção.',
    topics: ['Google Meu Negócio', 'Canal próprio', 'Métricas e plano'],
    task: 'Melhorar a presença digital e montar o plano dos próximos 90 dias.',
  },
]

export const idealBusinesses = [
  'Cafeterias',
  'Restaurantes',
  'Hamburguerias',
  'Pizzarias',
  'Docerias',
  'Confeitarias',
  'Lanchonetes',
  'Food trucks',
  'Deliverys',
  'Marcas artesanais',
]
