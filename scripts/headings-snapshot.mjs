// Gera um retrato de title, description, H1 e H2 de cada página do build (dist/).
// Uso: node scripts/headings-snapshot.mjs saida.json
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import * as cheerio from 'cheerio';

const root = 'dist';
const pages = {};
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name === 'index.html') {
      const path = '/' + relative(root, dir).split(sep).join('/') + (dir === root ? '' : '/');
      const $ = cheerio.load(readFileSync(full, 'utf8'));
      const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
      pages[path.replace('//', '/')] = {
        title: $('title').text(),
        description: $('meta[name="description"]').attr('content'),
        robots: $('meta[name="robots"]').attr('content'),
        h1: $('h1').map((_, el) => text(el)).get(),
        h2: $('h2').map((_, el) => text(el)).get(),
      };
    }
  }
};
walk(root);
writeFileSync(process.argv[2] ?? 'headings.json', JSON.stringify(pages, null, 1));
console.log(Object.keys(pages).length, 'páginas');
