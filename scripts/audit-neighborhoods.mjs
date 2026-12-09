import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { neighborhoods, neighborhoodZones } from '../src/data/neighborhoods.js';

const readPage = slug => load(fs.readFileSync(path.join('dist',slug,'index.html'),'utf8'));
const failures = [];
const summaries = [];

for (const item of neighborhoods) {
  const $ = readPage(item.slug);
  const title = $('title').text();
  const description = $('meta[name="description"]').attr('content') ?? '';
  const internal = [...new Set($('main a[href^="/"]').map((i,e)=>$(e).attr('href')).get())];
  const expected = ['/',`/${item.zone.slug}/`,`/${item.neighborSlug}/`];
  const words = $('main').text().trim().split(/\s+/).length;
  const schemas = $('script[type="application/ld+json"]').map((i,e)=>JSON.parse($(e).text())['@type']).get();
  const images = $('main img').toArray();
  const imageChecks = images.map(image => {
    const element = $(image);
    const sources = element.closest('picture').find('source').map((i,e)=>$(e).attr('srcset') ?? '').get();
    const responsiveFiles = [element.attr('src') ?? '', element.attr('srcset') ?? '', ...sources].join(',');
    return {
      avif: responsiveFiles.split(',').filter(Boolean).every(value => value.trim().split(/\s+/)[0].endsWith('.avif')),
      title: (element.attr('title') ?? '').toLocaleLowerCase('pt-BR').includes(item.name.toLocaleLowerCase('pt-BR')),
      alt: Boolean(element.attr('alt')),
      dimensions: Boolean(element.attr('width')) && Boolean(element.attr('height')),
    };
  });
  const checks = {
    title: [...title].length >= 50 && [...title].length <= 55,
    description: [...description].length >= 140 && [...description].length <= 145,
    h1: $('main h1').length === 1,
    headings: $('main h2').length >= 13 && $('main h3').length >= 20,
    words: words >= 1300 && words <= 1750,
    faq: $('main details').length === 7 && schemas.includes('FAQPage'),
    service: schemas.includes('Service'),
    breadcrumb: schemas.includes('BreadcrumbList'),
    canonical: $('link[rel="canonical"]').attr('href') === `https://mudancasnorj.com.br/${item.slug}/`,
    requiredLinks: expected.every(href=>internal.includes(href)),
    noAreasLink: !internal.includes('/areas-atendidas/'),
    onlyRequiredLinks: internal.every(href=>expected.includes(href)),
    images: images.length === 4 && imageChecks.every(check => Object.values(check).every(Boolean)),
  };
  const failed = Object.entries(checks).filter(([,ok])=>!ok).map(([name])=>name);
  if (failed.length) failures.push({slug:item.slug,failed,titleLength:[...title].length,descriptionLength:[...description].length,words,internal});
  summaries.push({slug:item.slug,titleLength:[...title].length,descriptionLength:[...description].length,words,h2:$('main h2').length,h3:$('main h3').length,internal});
}

const missingTargets = [];
for (const summary of summaries) for (const href of summary.internal) {
  if (href === '/') continue;
  const target = path.join('dist',href,'index.html');
  if (!fs.existsSync(target)) missingTargets.push({source:summary.slug,href});
}

const zoneSummaries = Object.values(neighborhoodZones).map(zone=>{
  const $ = readPage(zone.slug);
  return {slug:zone.slug,titleLength:[...$('title').text()].length,descriptionLength:[...($('meta[name="description"]').attr('content')??'')].length,words:$('main').text().trim().split(/\s+/).length,h1:$('main h1').length,neighborhoodLinks:$('main a[href^="/mudanca-"]').length};
});

const report = {generatedNeighborhoods:neighborhoods.length,failures,missingTargets:[...new Set(missingTargets.map(x=>JSON.stringify(x)))].map(x=>JSON.parse(x)),zoneSummaries,minWords:Math.min(...summaries.map(x=>x.words)),maxWords:Math.max(...summaries.map(x=>x.words))};
fs.writeFileSync('reports/neighborhood-audit.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
if (failures.length || missingTargets.length) process.exitCode = 1;
