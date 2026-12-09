import { neighborhoods, neighborhoodZones } from './neighborhoods.js';

const extraNeighborhoods = [
  ['mudanca-na-mangueira-rj', 'Mangueira', 'na', 'centro'],
  ['mudanca-em-paqueta-rj', 'Paquetá', 'em', 'centro'],
  ['mudanca-em-manguinhos-rj', 'Manguinhos', 'em', 'norte'],
  ['mudanca-no-vidigal-rj', 'Vidigal', 'no', 'sul'],
  ['mudanca-na-rocinha-rj', 'Rocinha', 'na', 'sul'],
  ['mudanca-no-jacarezinho-rj', 'Jacarezinho', 'no', 'norte'],
  ['mudanca-no-complexo-do-alemao-rj', 'Complexo do Alemão', 'no', 'norte'],
  ['mudanca-na-mare-rj', 'Maré', 'na', 'norte'],
  ['mudanca-na-vila-kennedy-rj', 'Vila Kennedy', 'na', 'oeste'],
  ['mudanca-no-jabour-rj', 'Jabour', 'no', 'oeste'],
  ['mudanca-na-cidade-de-deus-rj', 'Cidade de Deus', 'na', 'oeste'],
  ['mudanca-em-ingleses-rj', 'Ingleses', 'em', 'norte'],
].map(([slug, name, prep, zoneKey]) => ({
  slug,
  name,
  prep,
  zone: neighborhoodZones[zoneKey],
}));

const officialNeighborhoods = [...neighborhoods, ...extraNeighborhoods];

const titleEndings = [
  'Orçamento e Atendimento',
  'Atendimento Residencial',
  'Orçamento Residencial',
  'Serviço Residencial',
  'Atendimento Local',
  'Orçamento no Rio',
  'Orçamento Local',
  'Equipe Local',
  'Atendimento',
  'Orçamento',
  'Contato',
  'Guia',
  'Já',
  'Agora',
];

const buildTitle = (keyword) => {
  if (keyword.length >= 50 && keyword.length <= 55) return keyword;
  const match = titleEndings
    .map((ending) => `${keyword} | ${ending}`)
    .find((candidate) => candidate.length >= 50 && candidate.length <= 55);
  if (match) return match;
  if (keyword.length < 50) return `${keyword}${'.'.repeat(50 - keyword.length)}`;
  return keyword.slice(0, 55);
};

const buildDescription = (keyword) => {
  const openings = [
    ' para residências.',
    ' para casas e apartamentos.',
    ' para casas, apartamentos e condomínios.',
    ' com atendimento para casas e apartamentos.',
  ];
  const middles = [
    ' Avaliamos volume e acessos.',
    ' Avaliamos carga, acesso e trajeto.',
    ' Avaliamos volume, acessos e trajeto.',
    ' O planejamento considera volume, acessos e trajeto.',
    ' A avaliação considera carga, acessos e percurso.',
    ' Planejamento conforme volume, acessos e percurso.',
  ];
  const endings = [
    ' Peça seu orçamento.',
    ' Solicite seu orçamento.',
    ' Envie os dados e solicite seu orçamento.',
    ' Envie os dados e peça um orçamento pelo WhatsApp.',
    ' Informe os dados da residência e peça um orçamento.',
    ' Solicite uma avaliação pelo WhatsApp.',
  ];
  const boosters = ['', ' Hoje.', ' No Rio.', ' Fale conosco.', ' Consulte a equipe.', ' Peça uma avaliação.', ' Envie seus dados agora.', ' Atendimento pelo WhatsApp.'];
  for (const opening of openings) {
    for (const middle of middles) {
      for (const ending of endings) {
        for (const booster of boosters) {
          const candidate = `${keyword}${opening}${middle}${ending}${booster}`;
          if (candidate.length >= 140 && candidate.length <= 145) return candidate;
        }
      }
    }
  }
  throw new Error(`Não foi possível criar uma meta description entre 140 e 145 caracteres para: ${keyword}`);
};

const zoneContexts = {
  norte: {
    label: 'Zona Norte',
    intro: 'Na Zona Norte, a diferença entre ruas residenciais, edifícios e eixos de circulação torna indispensável conferir o endereço completo.',
    route: 'A organização considera o acesso ao imóvel, o ponto possível de parada e o percurso da equipe até o veículo.',
  },
  oeste: {
    label: 'Zona Oeste',
    intro: 'Na Zona Oeste, distâncias internas, tipos variados de imóvel e condições de acesso pedem uma leitura cuidadosa de cada endereço.',
    route: 'O trajeto deve ser conferido junto com portões, vagas, escadas, elevadores e a distância entre a residência e o veículo.',
  },
  sul: {
    label: 'Zona Sul',
    intro: 'Na Zona Sul, prédios, regras de condomínio e espaços de parada podem mudar bastante de uma rua para outra.',
    route: 'Horários autorizados, elevador de serviço e percurso pelas áreas comuns devem ser confirmados antes do atendimento.',
  },
  centro: {
    label: 'região central',
    intro: 'Na região central, movimento viário, edifícios e regras de acesso exigem que origem e destino sejam descritos com precisão.',
    route: 'A avaliação inclui horários, local de parada, elevadores, escadas e o caminho entre o imóvel e o veículo.',
  },
};

const accessVariants = [
  'Fotos desde a entrada do imóvel até o local dos móveis ajudam a identificar corredores, degraus, portões e pontos de passagem.',
  'Medidas de portas, elevadores e móveis maiores ajudam a antecipar desmontagens e dificuldades de movimentação.',
  'A informação sobre vagas, recuos, portaria e distância de carregamento ajuda a dimensionar o atendimento.',
  'Regras do condomínio, reserva de elevador e proteção das áreas comuns devem ser confirmadas pelo cliente.',
  'Origem e destino precisam ser avaliados separadamente, porque cada imóvel pode exigir recursos e sequências diferentes.',
];

const planningVariants = [
  'O inventário deve separar o que será transportado, o que permanecerá no imóvel e os itens que exigem atenção especial.',
  'Caixas identificadas por ambiente facilitam a conferência na retirada e a distribuição dos volumes no novo endereço.',
  'Alterações na quantidade de itens ou nas condições dos acessos devem ser informadas antes da data combinada.',
  'Documentos, medicamentos, valores e objetos de uso imediato devem permanecer sob responsabilidade do cliente.',
  'Móveis com componentes soltos, superfícies delicadas ou avarias anteriores precisam ser indicados antes do manuseio.',
];

const imageSets = [
  ['equipe-mudanca.avif', 'mudanca-residencial.avif', 'embalagem-movel.avif', 'transporte-eletrodomestico.avif', 'carregamento-caminhao.avif'],
  ['hero-residencial.avif', 'mudanca-apartamento.avif', 'transporte-movel.avif', 'embalagem-movel.avif', 'equipe-caminhao.avif'],
  ['equipe-caminhao.avif', 'carregamento-caminhao.avif', 'mudanca-residencial.avif', 'transporte-movel.avif', 'mudanca-apartamento.avif'],
];

const zoneKeyBySlug = Object.fromEntries(Object.entries(neighborhoodZones).map(([key, zone]) => [zone.slug, key]));

export const residentialNeighborhoods = officialNeighborhoods.map((item, index, all) => {
  const keywordName = item.name === 'Freguesia da Ilha do Governador' ? 'Freguesia Ilha do Governador' : item.name;
  const keyword = `Mudança Residencial ${item.prep} ${keywordName} RJ`;
  const zoneKey = zoneKeyBySlug[item.zone.slug] ?? 'norte';
  const sameZone = all.filter((candidate) => candidate.zone.slug === item.zone.slug && candidate.name !== item.name);
  const sibling = sameZone[index % sameZone.length];
  return {
    ...item,
    keywordName,
    keyword,
    title: buildTitle(keyword),
    description: buildDescription(keyword),
    slug: item.slug.replace(/^mudanca-/, 'mudanca-residencial-'),
    zoneKey,
    zoneContext: zoneContexts[zoneKey],
    accessNote: accessVariants[index % accessVariants.length],
    planningNote: planningVariants[(index * 3) % planningVariants.length],
    images: imageSets[index % imageSets.length],
    siblingName: sibling.name,
    siblingPrep: sibling.prep,
    siblingSlug: sibling.slug.replace(/^mudanca-/, 'mudanca-residencial-'),
  };
});

export const residentialNeighborhoodBySlug = Object.fromEntries(residentialNeighborhoods.map((item) => [item.slug, item]));
