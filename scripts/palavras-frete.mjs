// Conta as palavras próprias de cada bairro no frete (resumo, itens, polos, acesso, ruas, dica, faq, regiões).
import { freteContent, reforco } from '../src/data/freteContent/index.js';
import dicas from '../src/data/freteContent/dicas.js';
const conta = (t) => (t ?? '').split(/\s+/).filter(Boolean).length;
const linhas = Object.entries(freteContent).map(([nome, d]) => {
  const partes = [d.resumo, d.itens, d.polos, d.acesso, d.ruas, d.dica ?? dicas[nome], ...(d.faq ?? []).flat(), ...(d.regioes ?? []).flat(), reforco[nome]?.contexto, ...(reforco[nome]?.faq ?? []).flat()];
  return [nome, partes.reduce((s, t) => s + conta(t), 0)];
}).sort((a, b) => a[1] - b[1]);
const limite = Number(process.argv[2] ?? 250);
const abaixo = linhas.filter(([, n]) => n < limite);
console.log(`${linhas.length} bairros; ${abaixo.length} abaixo de ${limite} palavras`);
console.log(abaixo.map(([n, c]) => `${n}:${c}`).join(' | '));
