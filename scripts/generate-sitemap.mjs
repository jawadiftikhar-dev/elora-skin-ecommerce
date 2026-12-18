import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const base = 'https://glowvia.jawadiftikhar.com';

const read = (path) => readFile(resolve(root, path), 'utf8');
const [productsSrc, guidesSrc, categoriesSrc, brandsSrc, collectionsSrc] = await Promise.all([
  read('src/data/products.ts'),
  read('src/data/guides.ts'),
  read('src/data/categories.ts'),
  read('src/data/brands.ts'),
  read('src/data/collections.ts'),
]);

const slugs = (source, pattern) => [...source.matchAll(pattern)].map((match) => match[1]).filter(Boolean);
const productSlugs = [...new Set(slugs(productsSrc, /^\s{4}slug: '([^']+)',/gm))];
const guideSlugs = [...new Set(slugs(guidesSrc, /^\s{4}slug: '([^']+)',/gm))];
const categorySlugs = [...new Set(slugs(categoriesSrc, /^\s{4}slug: '([^']+)',/gm))];
const brandSlugs = [...new Set(slugs(brandsSrc, /^\s{4}slug: '([^']+)',/gm))];
const collectionSlugs = [...new Set(slugs(collectionsSrc, /^\s{4}slug: '([^']+)',/gm))];

const urls = [
  ['/', '1.0'],
  ['/shop', '0.9'],
  ['/brands', '0.7'],
  ['/skincare-guides', '0.8'],
  ['/collections', '0.8'],
  ['/new-arrivals', '0.7'],
  ['/best-sellers', '0.7'],
  ['/trending', '0.6'],
  ['/sale', '0.6'],
  ['/about', '0.5'],
  ['/contact', '0.4'],
  ['/faqs', '0.4'],
  ['/shipping-policy', '0.3'],
  ['/return-policy', '0.3'],
  ['/privacy-policy', '0.3'],
  ['/terms', '0.3'],  ['/free-ecommerce-website-template', '0.95'],
  ['/sitemap', '0.2'],
  ...categorySlugs.map((slug) => [`/category/${slug}`, '0.8']),
  ...productSlugs.map((slug) => [`/product/${slug}`, '0.85']),
  ...brandSlugs.map((slug) => [`/brands/${slug}`, '0.65']),
  ...collectionSlugs.map((slug) => [`/collections/${slug}`, '0.7']),
  ...guideSlugs.map((slug) => [`/skincare-guides/${slug}`, '0.7']),
];

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const canonical = (path) => (path === '/' ? `${base}/` : `${base}${path}/`);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(([path, priority]) => `  <url>\n    <loc>${escape(canonical(path))}</loc>\n    <lastmod>2026-12-13</lastmod>\n    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`;

await writeFile(resolve(root, 'public/sitemap.xml'), xml, 'utf8');
console.log(`Sitemap written with ${urls.length} URLs (${productSlugs.length} products, ${guideSlugs.length} guides).`);
