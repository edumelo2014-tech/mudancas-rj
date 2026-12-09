import fs from 'node:fs';
import sharp from 'sharp';
const files=fs.readdirSync('public/images').filter(f=>f.endsWith('.avif')&&!/-\d+\.avif$/.test(f));
const result=[];
for(const file of files){const p='public/images/'+file,m=await sharp(p).metadata();result.push({file,width:m.width,height:m.height,bytes:fs.statSync(p).size});for(const width of [480,800])if(m.width>width)await sharp(p).resize({width}).avif({quality:55,effort:5}).toFile(p.replace('.avif',`-${width}.avif`));}
await sharp('public/images/hero-mudanca-rj.avif').resize(1200,630,{fit:'cover'}).jpeg({quality:85}).toFile('public/images/social-preview.jpg');
fs.writeFileSync('reports/images.json',JSON.stringify(result,null,2));console.log(result);
