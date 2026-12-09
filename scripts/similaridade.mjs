// Mede texto exclusivo e semelhança máxima das páginas de bairro, como na auditoria de 09/12/2026:
// texto do <main>, nome do bairro neutralizado, acentos removidos, sequências de 5 palavras.
// Uso: node scripts/similaridade.mjs [bairro ...]
import { existsSync, readFileSync } from 'node:fs';
import * as cheerio from 'cheerio';
import { neighborhoods } from '../src/data/neighborhoods.js';
import { residentialNeighborhoods } from '../src/data/residentialNeighborhoods.js';
import { freteNeighborhoods } from '../src/data/freteNeighborhoods.js';
import { localContent } from '../src/data/localContent/index.js';

const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const models = { mudanca: neighborhoods, residencial: residentialNeighborhoods, frete: freteNeighborhoods };
const pages = [];
for (const [model, list] of Object.entries(models)) {
  for (const item of list) {
    const file = `dist/${item.slug}/index.html`;
    if (!existsSync(file)) continue;
    const $ = cheerio.load(readFileSync(file, 'utf8'));
    $('main script, main style').remove();
    let text = norm($('main').text().replace(/\s+/g, ' '));
    for (const n of [item.name, item.keywordName].filter(Boolean)) text = text.split(norm(n)).join(' bairrox ');
    const words = text.match(/[a-z0-9]+/g) ?? [];
    const sh = new Set();
    for (let i = 0; i + 5 <= words.length; i++) sh.add(words.slice(i, i + 5).join(' '));
    pages.push({ model, name: item.name, slug: item.slug, words: words.length, sh, local: Boolean(localContent[item.name]) });
  }
}
const rows = [];
for (const page of pages) {
  const others = pages.filter((o) => o.model === page.model && o !== page);
  const counts = new Map();
  for (const o of others) for (const s of o.sh) counts.set(s, true);
  let unique = 0; for (const s of page.sh) if (!counts.has(s)) unique++;
  let maxSim = 0, maxWith = '';
  for (const o of others) {
    let inter = 0; for (const s of page.sh) if (o.sh.has(s)) inter++;
    const sim = inter / page.sh.size; if (sim > maxSim) { maxSim = sim; maxWith = o.name; }
  }
  rows.push({ ...page, exclusivo: unique / page.sh.size, semelhanca: maxSim, maxWith });
}
// Uso: node scripts/similaridade.mjs --frete  (todas as páginas de frete)
const filtro = process.argv.slice(2);
const show = filtro[0] === '--frete' ? rows.filter((r) => r.model === 'frete')
  : rows.filter((r) => (filtro.length ? filtro.includes(r.name) : r.local));
const pct = (v) => `${Math.round(v * 100)}%`.padStart(4);
for (const r of show.sort((a, b) => a.exclusivo - b.exclusivo)) console.log(`${r.model.padEnd(11)} ${r.name.padEnd(24)} ${String(r.words).padStart(5)} palavras  exclusivo ${pct(r.exclusivo)}  semelhança ${pct(r.semelhanca)} (${r.maxWith})`);
const ok = show.filter((r) => r.exclusivo >= 0.4 && r.semelhanca < 0.6).length;
console.log(`\n${ok}/${show.length} páginas dentro da meta (exclusivo >= 40% e semelhança < 60%).`);
