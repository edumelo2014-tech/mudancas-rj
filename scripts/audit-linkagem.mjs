// Confere o cinturão de links no HTML gerado (dist):
// - cada página de bairro linka, dentro de um <p> do conteúdo, para o PRÓXIMO bairro do anel;
// - nenhuma página linka para outra página de bairro do mesmo tipo fora do anel (sem links de volta);
// - frete linka para "Frete na Zona X RJ" e para /fretes-rj/; mudança linka para o hub da zona e para a home;
// - seguindo os links, cada anel percorre a zona inteira e volta ao início.
import { readFileSync, existsSync } from 'node:fs';
import { cinturoes, proximoFrete, proximaMudanca, freteDaZona } from '../src/data/linkagem.js';
import { freteNeighborhoods } from '../src/data/freteNeighborhoods.js';
import { isRedirected, principalPathForName } from '../src/data/consolidation.js';

const ativos = Object.fromEntries(freteNeighborhoods.filter((n) => !isRedirected(n.slug)).map((n) => [n.name, n]));
const freteDe = (nome) => `/${ativos[nome].slug}/`;
const ler = (path) => {
  const file = `dist${path}index.html`;
  if (!existsSync(file)) return null;
  const html = readFileSync(file, 'utf8');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const emP = [...main.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].flatMap((m) => [...m[1].matchAll(/href="([^"]+)"/g)].map((x) => x[1]));
  const todos = [...main.matchAll(/<a [^>]*href="([^"]+)"/g)].map((x) => x[1]);
  return { emP, todos };
};

const erros = [];
let paginas = 0;
for (const [zona, anel] of Object.entries(cinturoes)) {
  const paginasFrete = new Set(anel.map(freteDe));
  const paginasMudanca = new Set(anel.map(principalPathForName).filter((p) => p && p !== '/centro-rj/'));
  for (const tipo of ['frete', 'mudanca']) {
    const visitados = [];
    const inicio = tipo === 'frete' ? anel[0] : anel.find((n) => n !== 'Centro');
    let atual = inicio;
    do {
      const path = tipo === 'frete' ? freteDe(atual) : principalPathForName(atual);
      const pg = ler(path);
      if (!pg) { erros.push(`${path}: página não existe`); break; }
      paginas++;
      const prox = tipo === 'frete' ? proximoFrete(atual) : proximaMudanca(atual);
      if (!pg.emP.includes(prox.path)) erros.push(`${path}: não linka no texto para o próximo ${prox.path}`);
      const mesmaZona = tipo === 'frete' ? paginasFrete : paginasMudanca;
      // "Frete no Centro RJ" também é a página da região central: os bairros do Centro linkam para ela e ela lista todos.
      const paginaDaZona = tipo === 'frete' ? freteDaZona(zona).path : `/${zona}/`;
      const extras = path === paginaDaZona ? [] : [...new Set(pg.todos.filter((h) => mesmaZona.has(h) && h !== prox.path && h !== path && h !== paginaDaZona))];
      if (extras.length) erros.push(`${path}: links extras para bairros da zona: ${extras.join(', ')}`);
      if (tipo === 'frete') {
        const zf = freteDaZona(zona).path;
        if (zf !== path && !pg.emP.includes(zf)) erros.push(`${path}: sem link no texto para ${zf}`);
        if (!pg.emP.includes('/fretes-rj/')) erros.push(`${path}: sem link no texto para /fretes-rj/`);
      } else {
        if (!pg.emP.includes(`/${zona}/`)) erros.push(`${path}: sem link no texto para /${zona}/`);
        if (!pg.emP.includes('/')) erros.push(`${path}: sem link no texto para a home`);
      }
      visitados.push(atual);
      atual = prox.name;
    } while (atual !== inicio && visitados.length < 200);
    const esperado = tipo === 'frete' ? anel.length : anel.filter((n) => n !== 'Centro').length;
    console.log(`${zona} ${tipo}: anel percorrido com ${visitados.length}/${esperado} bairros, ${atual === inicio ? 'fechado' : 'ABERTO'}`);
  }
}
console.log(`\n${paginas} páginas verificadas, ${erros.length} problemas`);
erros.slice(0, 40).forEach((e) => console.log(' -', e));
