// Linkagem interna das páginas de bairro: um cinturão (anel) fechado por zona.
//
// Cada bairro linka, dentro do texto, para o PRÓXIMO bairro do anel, nunca de volta para o anterior.
// O último bairro de cada zona fecha o anel linkando para o primeiro.
// A ordem segue a vizinhança geográfica (Irajá -> Vicente de Carvalho -> Vila Kosmos -> Vista Alegre ...).
// Além do próximo bairro, toda página linka para a página da zona e para o pilar:
//   frete   -> "Frete na Zona X RJ" e /fretes-rj/
//   mudança -> hub da zona (/zona-x-rj/) e home (/)
// O mesmo anel vale para frete e para mudança. Na mudança, o Centro não tem página de bairro
// (é o hub /centro-rj/), então o anel de mudança do Centro pula esse nome.
import { freteNeighborhoods } from './freteNeighborhoods.js';
import { isRedirected, principalPathForName } from './consolidation.js';
import { freteZonas } from './freteZonas.js';

export const cinturoes = {
  'zona-norte-rj': [
    // Grande Tijuca
    'Jacaré', 'Sampaio', 'Riachuelo', 'Rocha', 'São Francisco Xavier', 'Maracanã', 'Praça da Bandeira', 'Tijuca',
    'Alto da Boa Vista', 'Grajaú', 'Andaraí', 'Vila Isabel',
    // Grande Méier
    'Engenho Novo', 'Lins de Vasconcelos', 'Méier', 'Todos os Santos', 'Cachambi', 'Engenho de Dentro', 'Água Santa',
    'Encantado', 'Piedade', 'Abolição', 'Pilares', 'Engenho da Rainha', 'Tomás Coelho',
    // Madureira e subúrbios da Central
    'Cavalcanti', 'Engenheiro Leal', 'Cascadura', 'Quintino Bocaiuva', 'Campinho', 'Madureira', 'Vaz Lobo', 'Turiaçu',
    'Rocha Miranda', 'Oswaldo Cruz', 'Bento Ribeiro', 'Marechal Hermes', 'Honório Gurgel', 'Guadalupe',
    'Ricardo de Albuquerque', 'Anchieta', 'Parque Anchieta',
    // Pavuna e Irajá
    'Pavuna', 'Parque Colúmbia', 'Costa Barros', 'Barros Filho', 'Acari', 'Coelho Neto', 'Colégio', 'Irajá',
    'Vista Alegre', 'Vila da Penha', 'Vicente de Carvalho', 'Vila Kosmos',
    // Leopoldina
    'Brás de Pina', 'Cordovil', 'Jardim América', 'Vigário Geral', 'Parada de Lucas', 'Penha Circular', 'Penha', 'Olaria',
    'Ramos', 'Maré', 'Cidade Universitária',
    // Ilha do Governador
    'Galeão', 'Portuguesa', 'Jardim Guanabara', 'Jardim Carioca', 'Tauá', 'Moneró', 'Bancários',
    'Freguesia da Ilha do Governador', 'Pitangueiras', 'Praia da Bandeira', 'Cocotá', 'Zumbi', 'Ribeira', 'Cacuia',
    // De volta ao continente, fechando no Jacaré
    'Bonsucesso', 'Manguinhos', 'Complexo do Alemão', 'Higienópolis', 'Inhaúma', 'Del Castilho', 'Maria da Graça',
    'Jacarezinho',
  ],
  'zona-oeste-rj': [
    'Grumari', 'Vargem Grande', 'Vargem Pequena', 'Camorim', 'Recreio dos Bandeirantes', 'Barra da Tijuca', 'Joá',
    'Itanhangá', 'Barra Olímpica', 'Curicica', 'Jacarepaguá', 'Cidade de Deus', 'Gardênia Azul', 'Anil',
    'Freguesia de Jacarepaguá', 'Pechincha', 'Taquara', 'Tanque', 'Praça Seca', 'Vila Valqueire', 'Campo dos Afonsos',
    'Jardim Sulacap', 'Vila Militar', 'Deodoro', 'Magalhães Bastos', 'Realengo', 'Padre Miguel', 'Bangu', 'Jabour',
    'Vila Kennedy', 'Senador Camará', 'Gericinó', 'Santíssimo', 'Senador Vasconcelos', 'Campo Grande', 'Inhoaíba',
    'Cosmos', 'Paciência', 'Santa Cruz', 'Sepetiba', 'Pedra de Guaratiba', 'Barra de Guaratiba', 'Ilha de Guaratiba',
    'Guaratiba',
  ],
  'zona-sul-rj': [
    'Flamengo', 'Catete', 'Laranjeiras', 'Cosme Velho', 'Humaitá', 'Jardim Botânico', 'Gávea', 'Rocinha', 'São Conrado',
    'Vidigal', 'Leblon', 'Lagoa', 'Ipanema', 'Copacabana', 'Leme', 'Urca', 'Botafogo',
  ],
  'centro-rj': [
    'Centro', 'Lapa', 'Glória', 'Santa Teresa', 'Catumbi', 'Rio Comprido', 'Estácio', 'Cidade Nova', 'Mangueira',
    'São Cristóvão', 'Vasco da Gama', 'Benfica', 'Caju', 'Santo Cristo', 'Gamboa', 'Saúde', 'Paquetá',
  ],
};

const ativos = Object.fromEntries(
  freteNeighborhoods.filter((item) => !isRedirected(item.slug)).map((item) => [item.name, item]),
);

const proximoNoAnel = (name, temPagina) => {
  const anel = Object.values(cinturoes).find((lista) => lista.includes(name));
  if (!anel) return undefined;
  const lista = anel.filter((item) => item === name || temPagina(item));
  return lista[(lista.indexOf(name) + 1) % lista.length];
};

const mudancaPropria = (nome) => nome !== 'Centro' && Boolean(principalPathForName(nome));

/** Próximo bairro do anel para a página de frete: { name, prep, path }. */
export const proximoFrete = (name) => {
  const proximo = proximoNoAnel(name, (item) => Boolean(ativos[item]));
  return proximo && { name: proximo, prep: ativos[proximo].prep, path: `/${ativos[proximo].slug}/` };
};

/** Próximo bairro do anel para a página de mudança: { name, prep, path }. */
export const proximaMudanca = (name) => {
  const proximo = proximoNoAnel(name, mudancaPropria);
  return proximo && { name: proximo, prep: ativos[proximo].prep, path: principalPathForName(proximo) };
};

/** Página de frete da zona: "Frete na Zona Norte RJ" etc. (no Centro, a própria "Frete no Centro RJ"). */
export const freteDaZona = (zoneSlug) => {
  const zona = freteZonas[zoneSlug];
  return { texto: `frete ${zona.prep} ${zona.nome} RJ`, path: `/${zona.slug}/`, nome: zona.nome, prep: zona.prep };
};

/** Hub de mudança da zona: "mudança na Zona Norte RJ" etc. */
export const mudancaDaZona = (zone) => {
  const prep = zone.slug === 'centro-rj' ? 'no' : 'na';
  return { texto: `mudança ${prep} ${zone.name} RJ`, path: `/${zone.slug}/` };
};
