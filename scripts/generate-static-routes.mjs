import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const sitemap = await readFile(resolve(root, 'public/sitemap.xml'), 'utf8');
const baseHtml = await readFile(resolve(dist, 'index.html'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (urls.length === 0) throw new Error('No URLs found in public/sitemap.xml');

const homepage = urls.find((url) => /\/$/.test(url) && url.split('/').length <= 5) ?? urls[0];
const basePath = new URL(homepage).pathname;
const origin = new URL(homepage).origin;
const baseUrl = origin + (basePath.endsWith('/') ? basePath.slice(0, -1) : basePath);

const titleCase = (value) =>
  decodeURIComponent(value)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const metaFor = (relativePath) => {
  const clean = relativePath.replace(/^\/|\/$/g, '');
  const segments = clean.split('/').filter(Boolean);
  if (!clean) {
    return {
      title: 'Glowvia Skin — Free eCommerce Website Template & Skincare Demo',
      description:
        'Download a free premium eCommerce website template built with React, TypeScript and vanilla CSS. 44 products, customer and admin dashboards, cart, checkout and dark mode.',
    };
  }
  if (clean === 'free-ecommerce-website-template') {
    return {
      title: 'Free eCommerce Website Template — React + TypeScript Download | Glowvia Skin',
      description:
        'Download a free, complete eCommerce website template with a premium storefront, 44 products, customer account area and admin dashboard. React, TypeScript and MIT licensed.',
    };
  }
  if (segments[0] === 'product' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Glowvia Skin`,
      description: 'A skincare formula from the Glowvia Skin demonstration catalogue. View ingredients, use guidance, sizes, pricing and related products.',
    };
  }
  if (segments[0] === 'category' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Glowvia Skin`,
      description: `Explore Glowvia Skin ${titleCase(segments[1]).toLowerCase()} in the free React eCommerce template demo.`,
    };
  }
  if (segments[0] === 'skincare-guides' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Glowvia Skin Studies`,
      description: 'A practical, non-medical skincare guide from the Glowvia Skin demonstration.',
    };
  }
  if (segments[0] === 'brands' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Glowvia Skin`,
      description: 'Explore this Glowvia Skin house: its story, signature ingredients and featured formulas.',
    };
  }
  if (segments[0] === 'collections' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Glowvia Skin`,
      description: 'A curated Glowvia Skin collection from the free eCommerce website template demo.',
    };
  }
  const map = {
    shop: ['Shop All Skincare & Fragrance | Glowvia Skin', 'Browse all formulas in the free Glowvia Skin eCommerce template demo.'],
    'new-arrivals': ['New Arrivals | Glowvia Skin', 'The newest skincare and fragrance formulas in the Glowvia demonstration catalogue.'],
    'best-sellers': ['Bestsellers | Glowvia Skin', 'The most-loved formulas in the Glowvia Skin demonstration.'],
    trending: ['Trending | Glowvia Skin', 'Trending skincare and fragrance in the Glowvia demo store.'],
    sale: ['Sale & Offers | Glowvia Skin', 'A small edit of demonstration formulas with a temporary price adjustment.'],
    brands: ['The Six Houses | Glowvia Skin', 'Explore the six internal houses behind the Glowvia Skin template.'],
    collections: ['Collections | Glowvia Skin', 'Curated edits from the free Glowvia Skin eCommerce template.'],
    'skincare-guides': ['Skin Studies | Glowvia Skin', 'Twenty-one practical skincare guides from the Glowvia demonstration.'],
    about: ['About Glowvia Skin', 'The story and approach behind the Glowvia Skin demonstration brand.'],
    contact: ['Contact Glowvia Skin', 'Contact the demonstration Glowvia Skin studio.'],
    faqs: ['FAQs | Glowvia Skin', 'Questions about the Glowvia Skin demo, orders, delivery, downloads and boundaries.'],
    'shipping-policy': ['Shipping Policy | Glowvia Skin', 'Delivery configuration and demonstration shipping terms.'],
    'return-policy': ['Return & Refund Policy | Glowvia Skin', 'Demonstration return, hygiene and refund terms.'],
    'privacy-policy': ['Privacy Policy | Glowvia Skin', 'How the demonstration handles browser-local data and privacy.'],
    terms: ['Terms & Conditions | Glowvia Skin', 'Terms for the Glowvia Skin frontend demonstration.'],
    search: ['Search | Glowvia Skin', 'Search the Glowvia Skin demonstration catalogue.'],
    'order-tracking': ['Order Tracking | Glowvia Skin', 'Track a demonstration order with the simulated timeline.'],
    sitemap: ['Sitemap | Glowvia Skin', 'Complete index of the Glowvia Skin eCommerce template demo.'],
  };
  if (map[clean]) {
    return { title: map[clean][0], description: map[clean][1] };
  }
  if (segments[0] === 'brands') {
    return { title: 'The Six Houses | Glowvia Skin', description: 'Explore the internal houses of the Glowvia Skin template.' };
  }
  return {
    title: `${titleCase(clean)} | Glowvia Skin`,
    description: 'A page from the free Glowvia Skin eCommerce website template demonstration.',
  };
};

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let count = 0;
for (const urlValue of urls) {
  const url = new URL(urlValue);
  let relativePath = url.pathname;
  if (basePath !== '/' && relativePath.startsWith(basePath)) relativePath = relativePath.slice(basePath.length - 1);
  if (!relativePath || relativePath === '/' || relativePath.endsWith('/')) {
    // Add trailing slash only to the canonical, not to the sitemap parser.
  }
  if (relativePath === '/' || relativePath === '') continue;
  const clean = relativePath.replace(/^\/|\/$/g, '');
  const canonical = `${baseUrl}/${clean}/`;
  const meta = metaFor(relativePath);
  let html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s, `$1${escapeHtml(meta.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${escapeHtml(canonical)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${escapeHtml(canonical)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeHtml(meta.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/s, `$1${escapeHtml(meta.description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeHtml(meta.title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/s, `$1${escapeHtml(meta.description)}$2`);

  const target = resolve(dist, clean, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');
  count += 1;
}

console.log(`Created ${count} static route entries in dist for GitHub Pages.`);
