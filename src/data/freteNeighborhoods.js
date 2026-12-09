import { residentialNeighborhoods } from './residentialNeighborhoods.js';
import { freteSlugChanges } from './consolidation.js';

const slugify = (value) => value
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const baseFreteNeighborhoods = residentialNeighborhoods.map((neighborhood) => ({
  ...neighborhood,
  slug: ((slug) => freteSlugChanges[slug] ?? slug)(`frete-${neighborhood.prep}-${slugify(neighborhood.name)}-rj`),
}));

export const freteNeighborhoods = baseFreteNeighborhoods.map((neighborhood, index) => {
  const sameZone = baseFreteNeighborhoods.filter((item) => item.zone.slug === neighborhood.zone.slug);
  const sibling = sameZone[(sameZone.findIndex((item) => item.name === neighborhood.name) + 1) % sameZone.length];
  return { ...neighborhood, siblingName: sibling.name, siblingPrep: sibling.prep, siblingSlug: sibling.slug };
});

export const freteZones = [
  { name: 'Zona Norte', slug: 'frete-na-zona-norte-rj', key: 'zona-norte-rj' },
  { name: 'Zona Sul', slug: 'frete-na-zona-sul-rj', key: 'zona-sul-rj' },
  { name: 'Zona Oeste', slug: 'frete-na-zona-oeste-rj', key: 'zona-oeste-rj' },
  { name: 'Centro', slug: 'frete-na-regiao-central-rj', key: 'centro-rj' },
];
