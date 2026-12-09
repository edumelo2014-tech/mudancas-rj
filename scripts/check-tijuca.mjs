import fs from 'node:fs';
import { load } from 'cheerio';

const $ = load(fs.readFileSync('dist/mudanca-na-tijuca-rj/index.html', 'utf8'));
const schemas = [];
$('script[type="application/ld+json"]').each((index, element) => schemas.push(JSON.parse($(element).text())));
const description = $('meta[name="description"]').attr('content');
const title = $('title').text();
const result = {
  title,
  titleLength: [...title].length,
  description,
  descriptionLength: [...description].length,
  h1: $('h1').text(),
  h1Count: $('h1').length,
  h2Count: $('h2').length,
  h3Count: $('h3').length,
  canonical: $('link[rel="canonical"]').attr('href'),
  robots: $('meta[name="robots"]').attr('content'),
  schemaTypes: schemas.map(schema => schema['@type']),
  serviceArea: schemas.find(schema => schema['@type'] === 'Service')?.areaServed?.name,
  faqCount: schemas.find(schema => schema['@type'] === 'FAQPage')?.mainEntity?.length,
  internalLinks: [...new Set($('a[href^="/"]').map((index, element) => $(element).attr('href')).get())],
  whatsappMessages: [...new Set($('a[href*="wa.me"]').map((index, element) => new URL($(element).attr('href')).searchParams.get('text')).get())],
  image: {
    src: $('.bairro-hero-media img').attr('src'),
    srcset: $('.bairro-hero-media img').attr('srcset'),
    sizes: $('.bairro-hero-media img').attr('sizes'),
    width: $('.bairro-hero-media img').attr('width'),
    height: $('.bairro-hero-media img').attr('height'),
    loading: $('.bairro-hero-media img').attr('loading') || 'eager (padrão)',
    fetchpriority: $('.bairro-hero-media img').attr('fetchpriority'),
  },
  sitemap: fs.readFileSync('dist/sitemap-0.xml', 'utf8').includes('https://mudancasnorj.com.br/mudanca-na-tijuca-rj/'),
};
fs.writeFileSync('reports/tijuca-check.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
