// Dados institucionais centralizados da JE Calhas
// Edite este arquivo para atualizar contatos, horários, redes sociais ou opções do orçamento em todo o site.

export const EMPRESA = {
  nome: 'JE Calhas',
  nomeCompleto: 'JE Calhas — Soluções em Coberturas, Calhas, Rufos e Estruturas Metálicas',
  slogan: 'Protegendo seu patrimônio com qualidade e expertise.',
  descricaoCurta:
    'Especialistas em calhas, rufos, coifas e estruturas metálicas em Brasília, DF e Entorno. Mais de 10 anos oferecendo fabricação sob medida e instalação profissional.',
  areaAtuacao: 'Brasília, DF e Entorno',
  experienciaAnos: '10+',
  endereco: {
    curto: 'SHSN - Ceilândia, DF',
    cidade: 'Ceilândia',
    estado: 'DF',
    pais: 'BR',
  },
  horario: {
    texto: 'Segunda a Sábado: 08:00 às 18:00',
    curto: 'Seg a Sáb: 08h às 18h',
    diasSemana: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    abre: '08:00',
    fecha: '18:00',
  },
  contato: {
    whatsappNumero: '5561991530796',
    whatsappFormatado: '(61) 99153-0796',
    telefoneFixoNumero: '+556132733582',
    telefoneFixoFormatado: '(61) 3273-3582',
    email: 'jecalhas@gmail.com',
  },
  redesSociais: {
    instagram: 'https://www.instagram.com/jecalhasbsb',
    instagramHandle: '@jecalhasbsb',
    facebook: 'https://www.facebook.com/profile.php?id=61558145102309',
  },
  gaId: 'G-HL0B620BQV',
  logo: '/img/logo.png',
};

export const SERVICOS_ORCAMENTO = [
  {
    id: 'calhas',
    label: 'Calhas',
    descricao: 'Calha tipo K, americana, colonial, galvanizada ou alumínio',
  },
  {
    id: 'rufos',
    label: 'Rufos e Pingadeiras',
    descricao: 'Encosto, capa, contra-rufo, pingadeira e cumeeira',
  },
  {
    id: 'estruturas-metalicas',
    label: 'Estruturas Metálicas',
    descricao: 'Telhados, galpões, coberturas e mezaninos',
  },
  {
    id: 'coifas',
    label: 'Coifas e Exaustão',
    descricao: 'Coifas residenciais, industriais e dutos',
  },
  {
    id: 'serralheria',
    label: 'Serralheria / Sob Medida',
    descricao: 'Portões, grades e peças customizadas',
  },
];

export const TIPOS_IMOVEL = [
  { id: 'residencial', label: 'Residencial' },
  { id: 'comercial', label: 'Comercial' },
  { id: 'industrial', label: 'Industrial / Galpão' },
  { id: 'condominio', label: 'Condomínio / Obra' },
];

export const REGIOES_DF = [
  'Ceilândia',
  'Taguatinga',
  'Águas Claras',
  'Samambaia',
  'Vicente Pires',
  'Guará',
  'Plano Piloto (Asa Sul / Norte)',
  'Lago Sul / Lago Norte',
  'Sudoeste / Octogonal / Noroeste',
  'Sobradinho / Grande Colorado',
  'Gama',
  'Recanto das Emas',
  'Riacho Fundo I / II',
  'Santa Maria',
  'Planaltina',
  'Águas Lindas / Entorno do DF',
  'Outra região do DF / Entorno',
];

export function buildWhatsAppUrl(mensagem) {
  const texto = mensagem || 'Olá! Gostaria de solicitar um orçamento com a JE Calhas.';
  return `https://wa.me/${EMPRESA.contato.whatsappNumero}?text=${encodeURIComponent(texto)}`;
}

export function buildOrcamentoWhatsAppMessage({
  nome,
  telefone,
  email,
  servicoLabel,
  tipoImovelLabel,
  regiao,
  metragem,
  mensagem,
}) {
  const linhas = [
    '*Solicitação de Orçamento — Site JE Calhas*',
    '',
    servicoLabel ? `• *Serviço:* ${servicoLabel}` : null,
    tipoImovelLabel ? `• *Tipo de imóvel:* ${tipoImovelLabel}` : null,
    regiao ? `• *Região:* ${regiao}` : null,
    metragem ? `• *Metragem estimada:* ${metragem}` : null,
    '',
    nome ? `• *Nome:* ${nome}` : null,
    telefone ? `• *Telefone/WhatsApp:* ${telefone}` : null,
    email ? `• *E-mail:* ${email}` : null,
    mensagem ? `\n*Detalhes do projeto:*\n${mensagem}` : null,
  ].filter((item) => item !== null);

  return linhas.join('\n');
}
