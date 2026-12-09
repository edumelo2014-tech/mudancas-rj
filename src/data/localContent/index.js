// Junta o conteúdo local de todos os bairros já reescritos.
// Para incluir uma nova onda, crie o arquivo e acrescente-o em `ondas`.
import onda1a from './onda1a.js';
import onda1b from './onda1b.js';
import onda1c from './onda1c.js';
import onda1d from './onda1d.js';
import campoGrande from './campoGrande.js';
import { principalPathForName } from '../consolidation.js';
import { freteNeighborhoods } from '../freteNeighborhoods.js';

const ondas = [onda1a, onda1b, onda1c, onda1d, campoGrande];
export const localContent = Object.assign({}, ...ondas);

const freteByName = Object.fromEntries(freteNeighborhoods.map((item) => [item.name, item]));

/** Conteúdo local de um bairro, com os links para os vizinhos já resolvidos. */
export const getLocalContent = (name) => {
  const local = localContent[name];
  if (!local) return undefined;
  const vizinhos = local.vizinhos.map((vizinho) => ({
    name: vizinho,
    mudanca: principalPathForName(vizinho),
    frete: freteByName[vizinho] ? `/${freteByName[vizinho].slug}/` : undefined,
  }));
  return { ...local, vizinhos };
};
