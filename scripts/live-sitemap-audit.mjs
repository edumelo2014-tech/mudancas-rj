import fs from 'node:fs';

const sitemap = fs.readFileSync('reports/live-sitemap-0.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const results = new Array(urls.length);
let cursor = 0;

const worker = async () => {
  while (cursor < urls.length) {
    const index = cursor;
    cursor += 1;
    const url = urls[index];
    try {
      const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
      const html = await response.text();
      const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1]
        ?? html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical/i)?.[1]
        ?? null;
      const robots = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)/i)?.[1]
        ?? html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']robots/i)?.[1]
        ?? null;
      results[index] = { url, status: response.status, location: response.headers.get('location'), canonical, robots, bytes: html.length };
    } catch (error) {
      results[index] = { url, error: error.message };
    }
  }
};

await Promise.all(Array.from({ length: 12 }, worker));

const summary = {
  checkedAt: new Date().toISOString(),
  total: results.length,
  statusCounts: Object.fromEntries(Object.entries(Object.groupBy(results, (item) => String(item.status ?? 'error'))).map(([status, items]) => [status, items.length])),
  redirects: results.filter((item) => item.location).length,
  errors: results.filter((item) => item.error),
  canonicalMismatches: results.filter((item) => item.status === 200 && item.canonical !== item.url).map(({ url, canonical }) => ({ url, canonical })),
  noindex: results.filter((item) => /noindex/i.test(item.robots || '')).map((item) => item.url),
  emptyOrTiny: results.filter((item) => item.status === 200 && item.bytes < 5000).map(({ url, bytes }) => ({ url, bytes })),
};

fs.writeFileSync('reports/live-sitemap-audit.json', `${JSON.stringify({ summary, results }, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
