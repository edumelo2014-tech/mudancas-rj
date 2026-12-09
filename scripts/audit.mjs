import fs from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';
const root='https://mudancasnorj.com.br';
const files=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')&&f!=='404.html');
const rows=[];
for(const file of files){
 const html=fs.readFileSync(path.join('dist',file),'utf8'),$=load(html),url='/'+file.replaceAll('\\','/').replace(/index.html$/,'');
 const title=$('title').text(),description=$('meta[name=description]').attr('content')||'',h1=$('h1').text();
 const links=$('a[href]').toArray().map(e=>$(e).attr('href')).filter(h=>h.startsWith('/')&&!h.startsWith('//'));
 const broken=links.filter(h=>{const p=h.split(/[?#]/)[0];return !fs.existsSync(path.join('dist',p,p.endsWith('/')?'index.html':''))});
 const images=$('img').toArray().map(e=>({src:$(e).attr('src'),alt:$(e).attr('alt'),width:$(e).attr('width'),height:$(e).attr('height')}));
 const headings=$('h1,h2,h3,h4').toArray().map(e=>({level:+e.tagName[1],text:$(e).text()}));
 const schema=[];let schemaErrors=0;$('script[type="application/ld+json"]').each((i,e)=>{try{schema.push(JSON.parse($(e).text()))}catch{schemaErrors++}});
 rows.push({url,title,titleLength:[...title].length,description,descriptionLength:[...description].length,h1,h1Count:$('h1').length,canonical:$('link[rel=canonical]').attr('href'),robots:$('meta[name=robots]').attr('content')||'index, follow (padrão)',links:[...new Set(links)],broken,images,headings,schemaErrors,schemaTypes:schema.map(s=>s['@type']),ogImage:$('meta[property="og:image"]').attr('content'),mainCount:$('main').length,text:$('main').text().replace(/\s+/g,' ').trim()});
}
for(const row of rows){row.incoming=rows.filter(r=>r.url!==row.url&&r.links.includes(row.url)).length;row.duplicateTitle=rows.filter(r=>r.title===row.title).length>1;row.duplicateDescription=rows.filter(r=>r.description===row.description).length>1;row.headingJumps=row.headings.filter((h,i)=>i&&h.level>row.headings[i-1].level+1)}
fs.mkdirSync('reports',{recursive:true});const name=process.argv[2]||'after';fs.writeFileSync(`reports/${name}.json`,JSON.stringify(rows,null,2));
console.log(JSON.stringify(rows.map(({url,title,titleLength,description,descriptionLength,h1,headingJumps})=>({url,title,titleLength,description,descriptionLength,h1,headingJumps})),null,2));
