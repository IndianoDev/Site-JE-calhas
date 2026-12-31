// Catálogo centralizado de slides, produtos, modelos e especificações técnicas.
// Edite os blocos de "especificacoes" sempre que precisar atualizar dados técnicos junto à gestão.

export const HERO_SLIDES = [
  {
    id: 'calhas',
    image: '/img/hero/slide-1.webp',
    imageMobile: '/img/hero/slide-1-mobile.webp',
    badge: 'Brasília, DF e Entorno',
    title: 'Soluções Completas em Calhas e Coberturas',
    subtitle: 'Telhados, calhas, rufos e coifas sob medida com acabamento impecável e instalação profissional.',
    ctaHref: '/contato?servico=calhas',
    ctaLabel: 'Solicitar Orçamento',
    secondaryHref: '/produtos/calhas',
    secondaryLabel: 'Ver Calhas',
  },
  {
    id: 'serralheria',
    image: '/img/hero/slide-2.webp',
    imageMobile: '/img/hero/slide-2-mobile.webp',
    badge: 'Fabricação Própria',
    title: 'Serralheria em Geral com Alta Durabilidade',
    subtitle: 'Portões, grades, coifas e peças sob medida fabricadas com precisão para residências e comércios.',
    ctaHref: '/contato?servico=serralheria',
    ctaLabel: 'Solicitar Orçamento',
    secondaryHref: '/produtos',
    secondaryLabel: 'Ver Produtos',
  },
  {
    id: 'estruturas',
    image: '/img/hero/slide-3.webp',
    imageMobile: '/img/hero/slide-3-mobile.webp',
    badge: 'Projetos Residenciais e Industriais',
    title: 'Estruturas Metálicas Sob Medida',
    subtitle: 'Montagem de telhados, galpões e mezaninos com segurança estrutural e agilidade na execução.',
    ctaHref: '/contato?servico=estruturas-metalicas',
    ctaLabel: 'Solicitar Orçamento',
    secondaryHref: '/produtos/estruturas-metalicas',
    secondaryLabel: 'Ver Estruturas',
  },
];

export const SERVICOS_DESTAQUE = [
  {
    slug: 'estruturas-metalicas',
    servicoId: 'estruturas-metalicas',
    titulo: 'Estruturas Metálicas',
    resumo: 'Soluções robustas e personalizadas para telhados, galpões comerciais e mezaninos com precisão na montagem.',
    imagem: '/img/PHOTO-2024-03-31-15-56-42 2.jpg',
    href: '/produtos/estruturas-metalicas',
    tag: 'Galpões e Coberturas',
  },
  {
    slug: 'calhas',
    servicoId: 'calhas',
    titulo: 'Calhas Premium',
    resumo: 'Sistemas completos de drenagem pluvial com alta resistência à corrosão e acabamento que valoriza a fachada.',
    imagem: '/img/foto de calha 1 (2).jpg',
    href: '/produtos/calhas',
    tag: 'Drenagem Pluvial',
  },
  {
    slug: 'rufos',
    servicoId: 'rufos',
    titulo: 'Rufos Profissionais',
    resumo: 'Vedação eficiente contra infiltrações nas junções do telhado, com 7 modelos sob medida para cada projeto.',
    imagem: '/img/PHOTO-2024-03-31-21-31-30 2.jpg',
    href: '/produtos/rufos',
    tag: '7 Modelos Disponíveis',
  },
];

export const PROCESSO_ATENDIMENTO = [
  {
    numero: '01',
    titulo: 'Orçamento Rápido',
    descricao: 'Você envia as informações pelo site ou WhatsApp e nossa equipe entende a necessidade do imóvel.',
  },
  {
    numero: '02',
    titulo: 'Visita e Medição',
    descricao: 'Realizamos avaliação técnica no local no DF e Entorno para garantir encaixe exato e zero desperdício.',
  },
  {
    numero: '03',
    titulo: 'Fabricação Sob Medida',
    descricao: 'Produzimos calhas, rufos e peças metálicas com chapas selecionadas e acabamento reforçado.',
  },
  {
    numero: '04',
    titulo: 'Instalação Especializada',
    descricao: 'Equipe própria realiza a montagem limpa, segura e vedada, pronta para enfrentar chuvas intensas.',
  },
];

export const CATEGORIAS_PRODUTOS = [
  {
    id: 'calhas',
    servicoId: 'calhas',
    nome: 'Calhas',
    descricao: 'Escoamento eficiente da água da chuva para proteger paredes, fundações e pintura.',
    itens: [
      'Calha Tipo K',
      'Calha Tipo Americana',
      'Calha Colonial',
      'Calha Galvanizada',
      'Calha em Alumínio',
    ],
    imagem: '/img/Renderizadas/27.png',
    href: '/produtos/calhas',
  },
  {
    id: 'rufos',
    servicoId: 'rufos',
    nome: 'Rufos e Pingadeiras',
    descricao: 'Proteção definitiva para encontros entre telhado, platibandas, muros e paredes.',
    itens: [
      'Rufo de Encosto',
      'Rufo com Pingadeira',
      'Rufo de Capa',
      'Contra Rufo',
      'Cumeeiras e Peças Especiais',
    ],
    imagem: '/img/Renderizadas/11.png',
    href: '/produtos/rufos',
  },
  {
    id: 'coifas',
    servicoId: 'coifas',
    nome: 'Coifas e Componentes',
    descricao: 'Soluções sob medida para exaustão em cozinhas residenciais, áreas gourmet e ambientes industriais.',
    itens: [
      'Coifa Industrial',
      'Coifa Residencial e Gourmet',
      'Dutos de Ventilação',
      'Componentes para Exaustão',
      'Acessórios sob Medida',
    ],
    imagem: '/img/Renderizadas/28.png',
    href: '/contato?servico=coifas',
  },
  {
    id: 'sob-medida',
    servicoId: 'serralheria',
    nome: 'Peças Sob Medida',
    descricao: 'Desenvolvemos cortes, dobras e soluções metálicas personalizadas para reformas e obras únicas.',
    itens: [
      'Calhas Personalizadas',
      'Rufos Especiais',
      'Componentes Customizados',
      'Soluções para Projetos Únicos',
      'Peças para Reformas',
    ],
    imagem: '/img/Renderizadas/je-png-trans.png',
    href: '/contato?servico=serralheria',
  },
];

export const PRODUTO_CALHAS = {
  servicoId: 'calhas',
  titulo: 'Calhas Premium',
  subtitulo: 'Solução completa em drenagem pluvial para o seu telhado com qualidade, vedação e durabilidade.',
  seoTitle: 'Calhas Premium em Brasília DF | JE Calhas',
  seoDescription:
    'Calhas residenciais e comerciais em Brasília e Entorno. Fabricação sob medida, alta durabilidade e instalação profissional pela JE Calhas.',
  sobreParagrafos: [
    'Nossas calhas são fabricadas com materiais de alta resistência e acabamento cuidadoso, oferecendo durabilidade e escoamento eficiente mesmo em períodos de chuva intensa no Distrito Federal.',
    'O sistema preciso de encaixe e vedação ajuda a evitar infiltrações, protegendo fachadas, beirais e fundações com visual limpo que valoriza a arquitetura do imóvel.',
  ],
  galeriaPrincipal: [
    { id: 1, src: '/img/PHOTO-2024-03-31-15-56-41.jpg', alt: 'Calha instalada em cobertura residencial', caption: 'Instalação de calha sob medida com alinhamento preciso' },
    { id: 2, src: '/img/PHOTO-2024-03-31-15-56-42.jpg', alt: 'Detalhe de acabamento da calha', caption: 'Acabamento e vedação reforçada nas emendas' },
    { id: 3, src: '/img/PHOTO-2024-03-31-16-05-40 5.jpg', alt: 'Calha aplicada em fachada residencial', caption: 'Integração estética com o telhado e a fachada' },
    { id: 4, src: '/img/foto de calha 1 (2).jpg', alt: 'Sistema de calhas instalado pela JE Calhas', caption: 'Sistema completo de captação e escoamento pluvial' },
  ],
  // Especificações técnicas centralizadas para fácil revisão futura
  especificacoes: [
    { id: 1, titulo: 'Material', valor: 'Alumínio 0,7mm / Aço Galvanizado' },
    { id: 2, titulo: 'Cores Disponíveis', valor: 'Branco, Preto, Cinza, Terracota e Natural' },
    { id: 3, titulo: 'Garantia', valor: '15 anos contra corrosão (consulte condições)' },
    { id: 4, titulo: 'Aplicação', valor: 'Residencial, Comercial e Industrial' },
    { id: 5, titulo: 'Capacidade', valor: 'Dimensionada sob medida (até 200m² por trecho)' },
    { id: 6, titulo: 'Normas de Referência', valor: 'ABNT NBR 15575 / NBR 10844' },
  ],
  vantagens: [
    { id: 1, icone: 'shield', titulo: 'Alta Durabilidade', descricao: 'Resistente à corrosão, sol intenso e chuvas fortes.' },
    { id: 2, icone: 'tint', titulo: 'Escoamento Eficiente', descricao: 'Dimensionamento correto para evitar transbordamentos.' },
    { id: 3, icone: 'paint', titulo: 'Estética Limpa', descricao: 'Acabamento discreto que harmoniza com o telhado.' },
    { id: 4, icone: 'tools', titulo: 'Instalação Rápida', descricao: 'Equipe especializada com fixação segura e vedação completa.' },
  ],
  galeriaAplicacoes: [
    { id: 5, src: '/img/Renderizadas/5.png', alt: 'Aplicação de calha em obra 1', caption: 'Projeto de drenagem pluvial sob medida' },
    { id: 27, src: '/img/Renderizadas/27.png', alt: 'Aplicação de calha em obra 2', caption: 'Calha instalada com acabamento contínuo' },
    { id: 8, src: '/img/Renderizadas/8.png', alt: 'Aplicação de calha em obra 3', caption: 'Vedação lateral e direcionamento de água' },
    { id: 20, src: '/img/Renderizadas/20.png', alt: 'Aplicação de calha em obra 4', caption: 'Proteção de beiral em cobertura metálica' },
  ],
};

export const PRODUTO_RUFOS = {
  servicoId: 'rufos',
  titulo: 'Rufos Profissionais',
  subtitulo: 'Proteção e acabamento sob medida contra infiltrações em todas as junções do seu telhado.',
  seoTitle: 'Rufos Profissionais em Brasília DF | JE Calhas',
  seoDescription:
    'Linha completa de rufos de encosto, capa, pingadeira, contra-rufo e cumeeira em Brasília e Entorno. 7 modelos fabricados sob medida.',
  modelos: [
    { id: 1, nome: 'Rufo de Encosto', descricao: 'Proteção lateral entre o telhado e a parede com vedação precisa.', imagem: '/img/Renderizadas/1.jpg' },
    { id: 2, nome: 'Encosto com Pingadeira', descricao: 'Proteção lateral combinada com pingadeira que afasta a água da fachada.', imagem: '/img/Renderizadas/2.jpg' },
    { id: 3, nome: 'Rufo de Capa', descricao: 'Proteção superior para muros e platibandas contra infiltração de topo.', imagem: '/img/Renderizadas/3.jpg' },
    { id: 4, nome: 'Contra Rufo', descricao: 'Complemento técnico que reforça a estanqueidade em emendas verticais.', imagem: '/img/Renderizadas/4.jpg' },
    { id: 5, nome: 'Encosto com Capa', descricao: 'Solução integrada para proteção simultânea lateral e superior.', imagem: '/img/Renderizadas/5.jpg' },
    { id: 6, nome: 'Rufo com 1 Pingadeira', descricao: 'Acabamento para platibandas com direcionamento controlado da água.', imagem: '/img/Renderizadas/6.jpg' },
    { id: 7, nome: 'Cumeeira', descricao: 'Vedação e acabamento reforçado para o ponto mais alto do telhado.', imagem: '/img/Renderizadas/7.jpg' },
  ],
  galeriaPrincipal: [
    { id: 1, src: '/img/PHOTO-2024-07-03-21-10-31.jpg', alt: 'Rufo instalado em platibanda', caption: 'Instalação de rufo em muro e cobertura' },
    { id: 2, src: '/img/PHOTO-2024-07-03-21-10-33.jpg', alt: 'Detalhe de acabamento de rufo', caption: 'Dobra precisa e fixação vedada' },
    { id: 3, src: '/img/PHOTO-2024-03-31-21-31-29 4.jpg', alt: 'Rufo aplicado em residência', caption: 'Acabamento superior protegendo a alvenaria' },
    { id: 4, src: '/img/PHOTO-2024-07-03-21-10-31 2.jpg', alt: 'Conjunto de rufos instalados', caption: 'Alinhamento contínuo em toda a extensão do telhado' },
  ],
  especificacoes: [
    { id: 1, titulo: 'Material', valor: 'Chapa Galvanizada / Alumínio 0,7mm' },
    { id: 2, titulo: 'Cores', valor: 'Branco, Preto, Cinza, Terracota e Natural' },
    { id: 3, titulo: 'Garantia', valor: '12 anos contra corrosão (consulte condições)' },
    { id: 4, titulo: 'Aplicação', valor: 'Todos os tipos de telhados e muros' },
    { id: 5, titulo: 'Dimensões', valor: 'Peças padrão 3m ou fabricação sob medida' },
    { id: 6, titulo: 'Normas de Referência', valor: 'ABNT NBR 15575:2013' },
  ],
  aplicacoesTexto: [
    { titulo: 'Rufos de encosto', detalhe: 'Vedam junções verticais entre telhado e paredes.' },
    { titulo: 'Rufos de capa', detalhe: 'Protegem o topo de muros e platibandas contra umidade.' },
    { titulo: 'Cumeeira', detalhe: 'Garante fechamento estanque no encontro superior das águas do telhado.' },
    { titulo: 'Contra-rufo', detalhe: 'Reforça o acabamento em áreas críticas de exposição à chuva.' },
  ],
  vantagens: [
    { id: 1, icone: 'shield', titulo: 'Proteção Total', descricao: 'Bloqueia infiltrações nas junções mais sensíveis da obra.' },
    { id: 2, icone: 'tools', titulo: 'Instalação Técnica', descricao: 'Encaixe exato e vedação de alta aderência.' },
    { id: 3, icone: 'paint', titulo: 'Acabamento Valorizado', descricao: 'Evita manchas de escorrimento nas paredes externas.' },
    { id: 4, icone: 'sync', titulo: 'Dilatação Controlada', descricao: 'Montagem preparada para suportar variações térmicas.' },
  ],
};

export const PRODUTO_ESTRUTURAS = {
  servicoId: 'estruturas-metalicas',
  titulo: 'Estruturas Metálicas',
  subtitulo: 'Soluções robustas, ágeis e versáteis para telhados, galpões comerciais e mezaninos sob medida.',
  seoTitle: 'Estruturas Metálicas em Brasília DF | JE Calhas',
  seoDescription:
    'Fabricação e montagem de estruturas metálicas, galpões, telhados e mezaninos em Brasília e Entorno com a qualidade JE Calhas.',
  galeriaPrincipal: [
    { id: 1, src: '/img/PHOTO-2022-07-13-14-06-52 2.jpg', alt: 'Galpão com estrutura metálica', caption: 'Estrutura metálica para galpão com grande vão livre' },
    { id: 2, src: '/img/PHOTO-2022-08-03-16-33-57.jpg', alt: 'Detalhe de montagem estrutural', caption: 'Soldagem e acabamento estrutural de alta precisão' },
    { id: 3, src: '/img/PHOTO-2024-03-31-15-56-40.jpg', alt: 'Estrutura metálica para telhado residencial', caption: 'Cobertura metálica residencial pronta para telhamento' },
    { id: 4, src: '/img/PHOTO-2024-03-31-15-56-42 2.jpg', alt: 'Montagem de estrutura metálica', caption: 'Estrutura reforçada com acabamento anticorrosivo' },
  ],
  tipos: [
    { id: 1, icone: 'warehouse', nome: 'Telhados Industriais', descricao: 'Estruturas robustas para galpões, depósitos e áreas comerciais amplas.' },
    { id: 2, icone: 'home', nome: 'Coberturas Residenciais', descricao: 'Estruturas leves, duráveis e com ótimo acabamento para garagens e telhados.' },
    { id: 3, icone: 'layers', nome: 'Mezaninos', descricao: 'Aproveitamento inteligente de pé-direito para ampliar áreas úteis sem obra pesada.' },
    { id: 4, icone: 'ruler', nome: 'Projetos Customizados', descricao: 'Fabricação sob medida adaptada ao layout e às cargas do seu projeto.' },
  ],
  sobreParagrafos: [
    'Nossas estruturas metálicas são executadas com aço de alta resistência, combinando perfis dimensionados para oferecer excelente relação entre leveza, rigidez e durabilidade.',
    'Com fabricação controlada e montagem ágil no local, reduzimos drasticamente o prazo de obra, o entulho e o desperdício de material em comparação à construção convencional.',
  ],
  especificacoes: [
    { id: 1, titulo: 'Material', valor: 'Aço Galvanizado G-90 / Aço Estrutural' },
    { id: 2, titulo: 'Espessura', valor: 'De 0,95mm a 3,00mm (conforme projeto)' },
    { id: 3, titulo: 'Garantia', valor: '10 anos contra corrosão estrutural' },
    { id: 4, titulo: 'Normas de Referência', valor: 'ABNT NBR 6355 e NBR 14762' },
    { id: 5, titulo: 'Cobertura', valor: 'Projetos com vãos livres de até 30m' },
    { id: 6, titulo: 'Acabamento', valor: 'Pintura anticorrosiva / eletrostática ou galvanização' },
  ],
  vantagens: [
    { id: 1, icone: 'clock', titulo: 'Execução Ágil', descricao: 'Montagem significativamente mais rápida do que alvenaria tradicional.' },
    { id: 2, icone: 'ruler', titulo: 'Alta Precisão', descricao: 'Peças cortadas e soldadas com rigor técnico.' },
    { id: 3, icone: 'leaf', titulo: 'Obra Mais Limpa', descricao: 'Menos entulho, menor desperdício e material reciclável.' },
    { id: 4, icone: 'expand', titulo: 'Grandes Vãos Livres', descricao: 'Mais espaço útil com menor necessidade de pilares internos.' },
  ],
  galeriaProjetos: [
    { id: 26, src: '/img/Renderizadas/26.png', alt: 'Projeto de estrutura metálica 1', caption: 'Cobertura metálica executada em Brasília' },
    { id: 2, src: '/img/Renderizadas/2.png', alt: 'Projeto de estrutura metálica 2', caption: 'Estrutura reforçada para telhado amplo' },
    { id: 25, src: '/img/Renderizadas/25.png', alt: 'Projeto de estrutura metálica 3', caption: 'Montagem estrutural de galpão' },
    { id: 24, src: '/img/Renderizadas/24.png', alt: 'Projeto de estrutura metálica 4', caption: 'Detalhe de treliças e acabamento final' },
  ],
};
