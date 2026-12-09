import fs from 'node:fs';import path from 'node:path';import {load} from 'cheerio';
const rows=JSON.parse(fs.readFileSync('reports/after.json'));const docs=new Map(rows.map(r=>[r.url,load(fs.readFileSync(path.join('dist',r.url,'index.html'),'utf8'))]));
const problems=[];const external=new Set();const blocks=[];const references=new Set();
for(const r of rows){const $=docs.get(r.url);$('a[href]').each((i,e)=>{const href=$(e).attr('href');if(href==='#')problems.push({url:r.url,type:'placeholder'});if(href.startsWith('http')&&!href.startsWith('https://mudancasnorj.com.br'))external.add(href);if(href.startsWith('/')||href.startsWith('#')){const u=new URL(href,'https://mudancasnorj.com.br'+r.url);if(u.hash&&docs.has(u.pathname)&&!docs.get(u.pathname)(`[id="${decodeURIComponent(u.hash.slice(1))}"]`).length)problems.push({url:r.url,type:'fragment',href})}});
$('img[src],script[src],link[rel=stylesheet]').each((i,e)=>{const src=$(e).attr('src')||$(e).attr('href');if(src.startsWith('/')){references.add(src);if(!fs.existsSync(path.join('dist',src)))problems.push({url:r.url,type:'resource',src})}});
$('img[srcset]').each((i,e)=>$(e).attr('srcset').split(',').forEach(c=>{const src=c.trim().split(' ')[0];references.add(src);if(!fs.existsSync(path.join('dist',src)))problems.push({url:r.url,type:'srcset',src})}));
$('main p').each((i,e)=>{const text=$(e).text().replace(/\s+/g,' ').trim();if(text.length>100)blocks.push({url:r.url,text})});
}
const repeated=Object.entries(Object.groupBy(blocks,b=>b.text)).map(([text,entries])=>({text,urls:[...new Set(entries.map(e=>e.url))]})).filter(e=>e.urls.length>1).sort((a,b)=>b.urls.length-a.urls.length);
const depth={'/':0};let queue=['/'];while(queue.length){const u=queue.shift();for(const link of rows.find(r=>r.url===u).links){const v=link.split(/[?#]/)[0];if(docs.has(v)&&depth[v]===undefined){depth[v]=depth[u]+1;queue.push(v)}}}
const xml=load(fs.readFileSync('dist/sitemap-0.xml','utf8'),{xml:true});const sitemap=xml('loc').toArray().map(e=>xml(e).text());
const assets=fs.readdirSync('public/images').map(f=>'/images/'+f).filter(f=>!references.has(f)&&!f.endsWith('social-preview.jpg'));
fs.writeFileSync('reports/extended.json',JSON.stringify({problems,external:[...external],depth,sitemap,sitemapMatches:rows.every(r=>sitemap.includes('https://mudancasnorj.com.br'+r.url))&&sitemap.length===rows.length,repeated,unreferencedImageFiles:assets},null,2));console.log({problems,maxDepth:Math.max(...Object.values(depth)),sitemap:sitemap.length,assets});
