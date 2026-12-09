import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { residentialNeighborhoods } from '../src/data/residentialNeighborhoods.js';

const errors = [];
for (const neighborhood of residentialNeighborhoods) {
  const file = path.join('dist', neighborhood.slug, 'index.html');
  if (!fs.existsSync(file)) {
    errors.push(`${neighborhood.slug}: arquivo ausente`);
    continue;
  }

  const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
  const title = $('title').text();
  const description = $('meta[name="description"]').attr('content') ?? '';
  const h1 = $('h1');
  const internalArticleLinks = $('article a[href^="/"]');
  const contentImages = $('.local-hero img, article img');
  const canonical = $('link[rel="canonical"]').attr('href');
  const schemas = $('script[type="application/ld+json"]').map((_, element) => $(element).html()).get().join(' ');
  const normalizedKeyword = neighborhood.keyword.toLocaleLowerCase('pt-BR');

  if (title.length < 50 || title.length > 55 || !title.toLocaleLowerCase('pt-BR').includes(normalizedKeyword)) errors.push(`${neighborhood.slug}: title (${title.length})`);
  if (description.length < 140 || description.length > 145 || !description.toLocaleLowerCase('pt-BR').includes(normalizedKeyword)) errors.push(`${neighborhood.slug}: description (${description.length})`);
  if (h1.length !== 1 || !h1.text().toLocaleLowerCase('pt-BR').includes(normalizedKeyword)) errors.push(`${neighborhood.slug}: H1`);
  if ($('h2').length !== 8) errors.push(`${neighborhood.slug}: H2 (${$('h2').length})`);
  if ($('article h3').length !== 11) errors.push(`${neighborhood.slug}: H3 (${$('article h3').length})`);
  if ($('footer h4').length !== 3) errors.push(`${neighborhood.slug}: H4 (${$('footer h4').length})`);
  if (internalArticleLinks.length !== 2) errors.push(`${neighborhood.slug}: links internos no conteúdo (${internalArticleLinks.length})`);
  if (contentImages.filter((_, element) => !($(element).attr('src') ?? '').endsWith('.avif') || $(element).attr('title') !== neighborhood.keyword).length) errors.push(`${neighborhood.slug}: imagens`);
  if (canonical !== `https://mudancasnorj.com.br/${neighborhood.slug}/`) errors.push(`${neighborhood.slug}: canonical`);
  if (!schemas.includes('FAQPage') || !schemas.includes('BreadcrumbList') || !schemas.includes('Service')) errors.push(`${neighborhood.slug}: schemas`);
}

console.log(`Páginas residenciais auditadas: ${residentialNeighborhoods.length}`);
console.log(`Erros encontrados: ${errors.length}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
}
