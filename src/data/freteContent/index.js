// Conteúdo próprio das páginas "Frete [prep] Bairro RJ" (auditoria 8.3, todas as páginas de frete).
// Cada bairro tem: resumo, itens, polos (onde se compra perto), acesso (veículo e parada),
// ruas (ruas e relevo), dica (orientação prática; pode vir de dicas.js), trajetos [[destino, via]], vizinhos [nomes] e faq [[pergunta, resposta]].
import norte1 from './norte1.js';
import norte1b from './norte1b.js';
import norte2 from './norte2.js';
import norte2b from './norte2b.js';
import norte2c from './norte2c.js';
import norte3b from './norte3b.js';
import norte4 from './norte4.js';
import norte5 from './norte5.js';
import oeste3 from './oeste3.js';
import oeste4 from './oeste4.js';
import oeste5 from './oeste5.js';
import oeste6 from './oeste6.js';
import sul2 from './sul2.js';
import centro2 from './centro2.js';
import reforco1 from './reforco1.js';
import reforco2 from './reforco2.js';
import reforco3 from './reforco3.js';
import reforco4 from './reforco4.js';
import reforco5 from './reforco5.js';
import reforco6 from './reforco6.js';
import campoGrande from './campoGrande.js';
import norte3 from './norte3.js';
import oeste1 from './oeste1.js';
import oeste2 from './oeste2.js';
import sul from './sul.js';
import centro from './centro.js';
import dicas from './dicas.js';
import { freteNeighborhoods } from '../freteNeighborhoods.js';
import { isRedirected } from '../consolidation.js';

export const freteContent = Object.assign({}, norte1, norte1b, norte2, norte2b, norte2c, norte3, norte3b, norte4, norte5, oeste1, oeste2, oeste3, oeste4, oeste5, oeste6, sul, sul2, centro, centro2, campoGrande);

// Reforço de texto por bairro (09/12/2026): soma um parágrafo de contexto e perguntas extras, sem substituir nada.
export const reforco = Object.assign({}, reforco1, reforco2, reforco3, reforco4, reforco5, reforco6);

const activeFreteByName = Object.fromEntries(
  freteNeighborhoods.filter((item) => !isRedirected(item.slug)).map((item) => [item.name, item]),
);

/** Conteúdo de frete de um bairro no formato usado por LocalProfile e FreteNeighborhoodLayout. */
export const getFreteContent = (name) => {
  const data = freteContent[name];
  if (!data) return undefined;
  return {
    frete: { resumo: data.resumo, itens: data.itens, polos: data.polos, acesso: data.acesso, faq: [...data.faq, ...(reforco[name]?.faq ?? [])], dica: data.dica ?? dicas[name] },
    contexto: reforco[name]?.contexto,
    relevo: data.ruas,
    regioes: data.regioes,
    trajetos: data.trajetos,
    vizinhos: data.vizinhos
      .filter((vizinho) => activeFreteByName[vizinho])
      .map((vizinho) => ({ name: vizinho, frete: `/${activeFreteByName[vizinho].slug}/` })),
  };
};
