import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';

const htmlFiles = [];
const walk = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name === 'index.html') htmlFiles.push(file);
  }
};
walk('dist');

const pages = htmlFiles.map((file) => {
  const $ = load(fs.readFileSync(file, 'utf8'));
  const url = `/${path.relative('dist', file).replaceAll('\\', '/').replace(/index\.html$/, '')}`;
  const description = $('meta[name="description"]').attr('content') || '';
  const robots = $('meta[name="robots"]').attr('content') || '';
  const schemas = $('script[type="application/ld+json"]').length;
  $('script, style, nav, header, footer').remove();
  const text = $('main').text().replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR');
  const paragraphs = $('main p').map((_, element) => $(element).text().replace(/\s+/g, ' ').trim()).get().filter((item) => item.length > 60);
  return { url, description, robots, schemas, text, paragraphs, words: text.split(/\s+/).filter(Boolean).length };
});

const groupName = ({ url }) => {
  if (/^\/frete-(em|na|no|nos)-.+-rj\/$/.test(url)) return 'frete-bairro';
  if (/^\/mudanca-residencial-(em|na|no|nos)-.+-rj\/$/.test(url)) return 'residencial-bairro';
  if (/^\/mudanca-(em|na|no|nos)-.+-rj\/$/.test(url)) return 'mudanca-bairro';
  return 'outras';
};

const shingles = (text, size = 5) => {
  const words = text.replace(/[^a-záàâãéêíóôõúç0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const result = new Set();
  for (let index = 0; index <= words.length - size; index += 1) result.add(words.slice(index, index + size).join(' '));
  return result;
};

const jaccard = (left, right) => {
  let intersection = 0;
  for (const item of left) if (right.has(item)) intersection += 1;
  return intersection / (left.size + right.size - intersection);
};

const groups = Object.groupBy(pages, groupName);
const result = {
  generatedAt: new Date().toISOString(),
  totalIndexableHtmlPages: pages.length,
  noindexPages: pages.filter((page) => /noindex/i.test(page.robots)).length,
  pagesWithoutStructuredData: pages.filter((page) => !page.schemas).map((page) => page.url),
  groups: {},
};

for (const [name, items] of Object.entries(groups)) {
  const similarities = [];
  for (let index = 1; index < items.length; index += 1) {
    similarities.push(jaccard(shingles(items[index - 1].text), shingles(items[index].text)));
  }
  result.groups[name] = {
    count: items.length,
    minWords: Math.min(...items.map((item) => item.words)),
    maxWords: Math.max(...items.map((item) => item.words)),
    averageWords: Math.round(items.reduce((sum, item) => sum + item.words, 0) / items.length),
    averageAdjacentFiveWordSimilarity: similarities.length ? Number((similarities.reduce((sum, item) => sum + item, 0) / similarities.length).toFixed(3)) : null,
    maximumAdjacentFiveWordSimilarity: similarities.length ? Number(Math.max(...similarities).toFixed(3)) : null,
  };
}

const paragraphFrequency = new Map();
for (const page of pages) {
  for (const paragraph of page.paragraphs) paragraphFrequency.set(paragraph, (paragraphFrequency.get(paragraph) || 0) + 1);
}
result.mostRepeatedParagraphs = [...paragraphFrequency]
  .filter(([, count]) => count >= 10)
  .sort((left, right) => right[1] - left[1])
  .slice(0, 20)
  .map(([text, count]) => ({ count, text }));

const descriptionFrequency = new Map();
for (const page of pages) descriptionFrequency.set(page.description, (descriptionFrequency.get(page.description) || 0) + 1);
result.duplicateDescriptions = [...descriptionFrequency]
  .filter(([, count]) => count > 1)
  .sort((left, right) => right[1] - left[1])
  .slice(0, 20)
  .map(([description, count]) => ({ count, description }));

fs.writeFileSync('reports/spam-update-metrics.json', `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result, null, 2));
