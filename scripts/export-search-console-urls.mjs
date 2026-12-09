import fs from 'node:fs';
import { load } from 'cheerio';

const sitemapPath = 'dist/sitemap-0.xml';
const outputPath = 'docs/urls-search-console.md';
const xml = load(fs.readFileSync(sitemapPath, 'utf8'), { xmlMode: true });
const urls = xml('loc').map((_, element) => xml(element).text().trim()).get().sort((a, b) => a.localeCompare(b, 'pt-BR'));

const content = [
  '# URLs para indexação no Google Search Console',
  '',
  `Total: ${urls.length} URLs canônicas.`,
  '',
  '## Sitemap recomendado',
  '',
  '- [https://mudancasnorj.com.br/sitemap-index.xml](https://mudancasnorj.com.br/sitemap-index.xml)',
  '',
  '## Todas as URLs',
  '',
  ...urls.map(url => `- [${url}](${url})`),
  '',
].join('\n');

fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync(outputPath, content, 'utf8');
console.log(JSON.stringify({ outputPath, total: urls.length }, null, 2));
