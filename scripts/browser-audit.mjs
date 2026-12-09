import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright';
import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
const base=process.env.AUDIT_URL||'http://127.0.0.1:4328';
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.avif':'image/avif','.svg':'image/svg+xml','.jpg':'image/jpeg','.xml':'application/xml'};
const server=http.createServer((req,res)=>{let p=path.join('dist',decodeURIComponent(req.url.split('?')[0]));if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');if(!fs.existsSync(p)){res.statusCode=404;p='dist/404.html'}res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');res.end(fs.readFileSync(p))}).listen(4328,'127.0.0.1');
const chromePath='C:/Program Files/Google/Chrome/Application/chrome.exe';
const routes=JSON.parse(fs.readFileSync('reports/after.json')).map(r=>r.url);
const browser=await chromium.launch({executablePath:chromePath,headless:true});const results=[];
for(const width of (process.env.LIGHTHOUSE_ONLY ? [] : [360,390,1280])){const page=await browser.newPage({viewport:{width,height:900}});for(const url of routes){const errors=[];page.removeAllListeners('pageerror');page.on('pageerror',e=>errors.push(e.message));const response=await page.goto(base+url);await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,25))}window.scrollTo(0,0)});await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});
results.push({url,width,status:response.status(),errors,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),hiddenH1:[...document.querySelectorAll('h1')].some(e=>getComputedStyle(e).display==='none'||getComputedStyle(e).visibility==='hidden'),domElements:document.querySelectorAll('*').length}))});}
if(width===390){await page.goto(base);await page.locator('[data-menu-toggle]').click();results.push({test:'menu-mobile',expanded:await page.locator('[data-menu-toggle]').getAttribute('aria-expanded')});await page.locator('[data-menu-toggle]').click();await page.screenshot({path:'reports/home-mobile.png',fullPage:true});}await page.close();}
await browser.close();if(!process.env.LIGHTHOUSE_ONLY)fs.writeFileSync('reports/browser.json',JSON.stringify(results,null,2));console.log('Browser',results.filter(r=>r.overflow||r.errors?.length||r.brokenImages?.length));
if(process.env.BROWSER_ONLY){server.close();process.exit(0)}
fs.mkdirSync('.audit-browser',{recursive:true});
const chrome=await launch({chromePath,chromeFlags:['--headless','--no-sandbox'],userDataDir:path.resolve('.audit-browser')});
const scores=[];const templates=process.env.AUDIT_PATH ? [process.env.AUDIT_PATH] : ['/','/servicos/','/mudanca-residencial-rj/','/mudancas-com-icamento-rj/','/mudanca-na-tijuca-rj/','/mudanca-em-vila-isabel-rj/','/zona-norte-rj/','/zona-oeste-rj/','/zona-sul-rj/','/centro-rj/','/areas-atendidas/','/blog/','/como-organizar-uma-mudanca/','/contato/'];
for(const formFactor of ['mobile','desktop'])for(const url of templates){const config=formFactor==='desktop'?{extends:'lighthouse:default',settings:{formFactor:'desktop',screenEmulation:{mobile:false,width:1350,height:940,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1,requestLatencyMs:0,downloadThroughputKbps:0,uploadThroughputKbps:0}}}:undefined;const result=await lighthouse(base+url,{port:chrome.port,output:'json',onlyCategories:['performance','accessibility','best-practices','seo']},config);const lhr=result.lhr;const name=(url==='/'?'home':url.replaceAll('/',''))+'-'+formFactor;fs.writeFileSync(`reports/lighthouse-${name}.json`,JSON.stringify(lhr));const entry={url,formFactor,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),lcp:lhr.audits['largest-contentful-paint'].numericValue,cls:lhr.audits['cumulative-layout-shift'].numericValue,tbt:lhr.audits['total-blocking-time'].numericValue,issues:Object.values(lhr.audits).filter(a=>a.score!==null&&a.score<1).map(a=>({id:a.id,title:a.title,display:a.displayValue}))};scores.push(entry);console.log(JSON.stringify(entry));fs.writeFileSync('reports/lighthouse-summary.json',JSON.stringify(scores,null,2));}
await chrome.kill();server.close();

