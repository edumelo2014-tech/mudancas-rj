// Consolidação das páginas de bairro (auditoria SEO de 09/12/2026, itens 3.3 e 8.2).
//
// Regras:
// - Onde existem "mudança em" e "mudança residencial em", fica só a principal do Anexo A.
//   A outra recebe 301 e sai do build e do sitemap.
// - Frete continua como página separada em todos os bairros.
// - As agregadoras de mudança residencial por zona recebem 301 para os hubs de zona.
// - Frete por zona: páginas próprias (frete-na-zona-norte/sul/oeste-rj); a região central fica em frete-no-centro-rj.
// - Centro: /centro-rj/ é o hub. "Mudança no Centro" e "mudança residencial no Centro"
//   recebem 301 para ele; "frete no Centro" continua.
// - Freguesia (Ilha do Governador): o frete passa a usar o mesmo padrão de endereço
//   das páginas de mudança (sem o "da"), com 301 do endereço antigo.
//
// Este arquivo também alimenta scripts/gerar-redirects.mjs, que escreve os 301 no vercel.json.

import { neighborhoods } from './neighborhoods.js';
import { residentialNeighborhoods } from './residentialNeighborhoods.js';

// Bairros em que a "mudança residencial em" é a principal (coluna "Principal" do Anexo A).
export const residentialPrincipalNames = new Set([
  'Alto da Boa Vista', 'Anil', 'Bancários', 'Cachambi', 'Cacuia', 'Caju', 'Camorim', 'Catete',
  'Cavalcanti', 'Cidade Universitária', 'Copacabana', 'Engenho Novo', 'Flamengo',
  'Freguesia da Ilha do Governador', 'Freguesia de Jacarepaguá', 'Galeão', 'Gamboa', 'Glória',
  'Humaitá', 'Itanhangá', 'Jardim Sulacap', 'Leme', 'Penha', 'Portuguesa', 'Praça da Bandeira',
  'Praça Seca', 'Praia da Bandeira', 'Recreio dos Bandeirantes', 'Riachuelo', 'Ribeira', 'Sampaio',
  'Santo Cristo', 'São Conrado', 'Saúde', 'Senador Vasconcelos', 'Tanque', 'Taquara',
  'Todos os Santos', 'Vila Militar', 'Vila Valqueire',
]);

const CENTRO_HUB = '/centro-rj/';
const path = (slug) => `/${slug}/`;

// "Frete na Zona Norte/Sul/Oeste RJ" voltaram como páginas próprias e completas (decisão do cliente, 09/12/2026).
// A região central usa "Frete no Centro RJ", que já existia como página do bairro e passou a listar a região.
const zoneAggregators = {
  'frete-na-regiao-central-rj': '/frete-no-centro-rj/',
  'mudanca-residencial-na-zona-norte-rj': '/zona-norte-rj/',
  'mudanca-residencial-na-zona-oeste-rj': '/zona-oeste-rj/',
  'mudanca-residencial-na-zona-sul-rj': '/zona-sul-rj/',
  'mudanca-residencial-na-regiao-central-rj': CENTRO_HUB,
};

// Endereços antigos de frete que mudaram de padrão.
export const freteSlugChanges = {
  'frete-na-freguesia-da-ilha-do-governador-rj': 'frete-na-freguesia-ilha-do-governador-rj',
};

const residentialByName = Object.fromEntries(residentialNeighborhoods.map((item) => [item.name, item]));
const mudancaNames = new Set(neighborhoods.map((item) => item.name));

// Páginas removidas: "Ingleses" e "Argentino" não são bairros do Rio de Janeiro (decisão de 09/12/2026).
const removedPages = {
  'mudanca-em-ingleses-rj': '/zona-norte-rj/',
  'mudanca-residencial-em-ingleses-rj': '/zona-norte-rj/',
  'frete-em-ingleses-rj': '/fretes-rj/',
  'mudanca-no-argentino-rj': '/zona-norte-rj/',
  'mudanca-residencial-no-argentino-rj': '/zona-norte-rj/',
  'frete-no-argentino-rj': '/fretes-rj/',
};

/** Mapa slug antigo -> caminho de destino (301). */
export const redirectMap = (() => {
  const map = { ...zoneAggregators, ...removedPages };
  for (const [from, to] of Object.entries(freteSlugChanges)) map[from] = path(to);
  for (const mudanca of neighborhoods) {
    const residential = residentialByName[mudanca.name];
    if (mudanca.name === 'Centro') {
      map[mudanca.slug] = CENTRO_HUB;
      if (residential) map[residential.slug] = CENTRO_HUB;
      continue;
    }
    if (!residential) continue;
    // Decisão do cliente (09/12/2026): a página principal de cada bairro é sempre "Mudança [prep] Bairro RJ".
    // A página residencial do mesmo bairro redireciona para ela, inclusive nos 40 bairros do Anexo A.
    map[residential.slug] = path(mudanca.slug);
  }
  return map;
})();

export const isRedirected = (slug) => Object.hasOwn(redirectMap, slug);

/** Recebe um caminho interno ("/slug/") e devolve o endereço final, já seguindo o 301. */
export const resolvePath = (href) => {
  const match = /^\/([^/#?]+)\/?(.*)$/.exec(href);
  if (!match) return href;
  const target = redirectMap[match[1]];
  return target ? target + (match[2] && !match[2].startsWith('/') ? match[2] : '') : href;
};

/** Página principal de mudança de um bairro (pelo nome), depois da consolidação. */
export const principalPathForName = (name) => {
  if (name === 'Centro') return CENTRO_HUB;
  const residential = residentialByName[name];
  if (!mudancaNames.has(name)) return residential ? path(residential.slug) : undefined;
  const mudanca = neighborhoods.find((item) => item.name === name);
  return path(mudanca.slug);
};
