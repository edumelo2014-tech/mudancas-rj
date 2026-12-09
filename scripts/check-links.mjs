// Verifica se todo link interno do build (dist/) aponta para uma página que existe.
// Uso: node scripts/check-links.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import * as cheerio from 'cheerio';

const root = 'dist';
const site = 'https://mudancasnorj.com.br';
const broken = new Map();
let total = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.html')) {
      const page = '/' + relative(root, dir).split(sep).join('/');
      const $ = cheerio.load(readFileSync(full, 'utf8'));
      $('a[href]').each((_, el) => {
        let href = $(el).attr('href');
        if (href.startsWith(site)) href = href.slice(site.length) || '/';
        if (!href.startsWith('/') || href.startsWith('//')) return;
        const clean = decodeURI(href.split('#')[0].split('?')[0]);
        total++;
        const target = join(root, clean, clean.endsWith('/') ? 'index.html' : '');
        if (!existsSync(target)) {
          if (!broken.has(clean)) broken.set(clean, new Set());
          broken.get(clean).add(page);
        }
      });
    }
  }
};
walk(root);
console.log(`${total} links internos verificados; ${broken.size} destinos inexistentes.`);
for (const [href, pages] of broken) console.log(href, '<-', pages.size, 'página(s), ex.:', [...pages].slice(0, 2).join(', '));
process.exitCode = broken.size ? 1 : 0;
