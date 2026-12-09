import { readFileSync, readdirSync, existsSync } from 'node:fs';
import * as cheerio from 'cheerio';
const [slug, prefix] = process.argv.slice(2);
const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const words = (t) => norm(t).match(/[a-z0-9]+/g) ?? [];
const sh = (w) => { const s = new Set(); for (let i=0;i+5<=w.length;i++) s.add(w.slice(i,i+5).join(' ')); return s; };
const others = new Set();
for (const d of readdirSync('dist')) if (d.startsWith(prefix) && d !== slug && existsSync(`dist/${d}/index.html`)) {
  const $ = cheerio.load(readFileSync(`dist/${d}/index.html`,'utf8')); for (const x of sh(words($('main').text()))) others.add(x);
}
const $ = cheerio.load(readFileSync(`dist/${slug}/index.html`,'utf8'));
$('main script, main style').remove();
const groups = []; let cur = { h: '(topo)', t: '' }; groups.push(cur);
const walk = (node) => { for (const c of node.children ?? []) {
  if (c.type === 'text') cur.t += ' ' + c.data;
  else if (c.type === 'tag') { if (/^h[23]$/.test(c.name)) { cur = { h: `${c.name} ${$(c).text().trim()}`, t: $(c).text() }; groups.push(cur); } else walk(c); } } };
walk($('main')[0]);
let tot = 0;
for (const g of groups) { const w = words(g.t); if (!w.length) continue; const s = sh(w); let r=0; for (const x of s) if (others.has(x)) r++; tot += w.length;
  console.log(`${String(w.length).padStart(4)} pal ${String(Math.round(100*r/Math.max(1,s.size))).padStart(3)}% rep  ${g.h.slice(0,80)}`); }
console.log('total', tot);
