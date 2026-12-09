#!/bin/sh
# Verificação completa de um lote: build, cinturão, links, headings e similaridade do frete.
set -e
npx astro build > /tmp/build.log 2>&1 || { tail -20 /tmp/build.log; echo "FALHOU: build"; exit 1; }
grep -q "Complete!" /tmp/build.log || { echo "FALHOU: build incompleto"; exit 1; }
node scripts/audit-linkagem.mjs | tail -1
node scripts/check-links.mjs | tail -1
node scripts/headings-snapshot.mjs > /dev/null 2>&1
node -e "
const A=require('./reports/headings-antes.json'),D=require('./reports/headings-depois.json');let h1=0,lost=0;
for(const [p,v] of Object.entries(A.pages??A)){const w=(D.pages??D)[p];if(!w)continue;if(JSON.stringify(v.h1)!==JSON.stringify(w.h1))h1++;const s=new Set(w.h2);if(v.h2.some(x=>!s.has(x)))lost++}
console.log('H1 mudados',h1,'| páginas que perderam H2',lost);if(h1||lost)process.exit(1)"
node scripts/similaridade.mjs --frete 2>/dev/null | tail -3
node scripts/palavras-frete.mjs | head -1
