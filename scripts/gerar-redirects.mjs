// Escreve no vercel.json os 301 da consolidação de páginas (src/data/consolidation.js).
// Rodar sempre que o mapa de consolidação mudar: node scripts/gerar-redirects.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { redirectMap } from '../src/data/consolidation.js';

const file = new URL('../vercel.json', import.meta.url);
const config = JSON.parse(readFileSync(file, 'utf8'));
// Os redirecionamentos gerados usam statusCode 301; os fixos (domínio, index.html) usam permanent.
const fixed = config.redirects.filter((rule) => rule.statusCode !== 301);
const generated = Object.entries(redirectMap)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([slug, destination]) => ({ source: `/${slug}/`, destination, statusCode: 301 }));
config.redirects = [...fixed, ...generated];
const lines = JSON.stringify(config, null, 2)
  // Uma regra por linha, para o arquivo continuar legível.
  .replace(/\{\n\s+"source": ([^\n]+)\n\s+"destination": ([^\n]+)\n\s+"statusCode": 301\n\s+\}/g, '{"source": $1 "destination": $2 "statusCode": 301}');
writeFileSync(file, lines + '\n');
console.log(`${generated.length} redirecionamentos 301 gravados (${fixed.length} regras fixas mantidas).`);
