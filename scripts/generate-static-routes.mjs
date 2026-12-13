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
      title: 'Élora Skin — Free eCommerce Website Template & Skincare Demo',
      description:
        'Download a free premium eCommerce website template built with React, TypeScript and vanilla CSS. 44 products, customer and admin dashboards, cart, checkout and dark mode.',
    };
  }
  if (clean === 'free-ecommerce-website-template') {
    return {
      title: 'Free eCommerce Website Template — React + TypeScript Download | Élora Skin',
      description:
        'Download a free, complete eCommerce website template with a premium storefront, 44 products, customer account area and admin dashboard. React, TypeScript and MIT licensed.',
    };
  }
  if (segments[0] === 'product' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Élora Skin`,
      description: 'A skincare formula from the Élora Skin demonstration catalogue. View ingredients, use guidance, sizes, pricing and related products.',
    };
  }
  if (segments[0] === 'category' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Élora Skin`,
      description: `Explore Élora Skin ${titleCase(segments[1]).toLowerCase()} in the free React eCommerce template demo.`,
    };
  }
  if (segments[0] === 'skincare-guides' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Élora Skin Studies`,
      description: 'A practical, non-medical skincare guide from the Élora Skin demonstration.',
    };
  }
  if (segments[0] === 'brands' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Élora Skin`,
      description: 'Explore this Élora Skin house: its story, signature ingredients and featured formulas.',
    };
  }
  if (segments[0] === 'collections' && segments[1]) {
    return {
      title: `${titleCase(segments[1])} | Élora Skin`,
      description: 'A curated Élora Skin collection from the free eCommerce website template demo.',
    };
  }
  const map = {
    shop: ['Shop All Skincare & Fragrance | Élora Skin', 'Browse all formulas in the free Élora Skin eCommerce template demo.'],
    'new-arrivals': ['New Arrivals | Élora Skin', 'The newest skincare and fragrance formulas in the Élora demonstration catalogue.'],
    'best-sellers': ['Bestsellers | Élora Skin', 'The most-loved formulas in the Élora Skin demonstration.'],
    trending: ['Trending | Élora Skin', 'Trending skincare and fragrance in the Élora demo store.'],
    sale: ['Sale & Offers | Élora Skin', 'A small edit of demonstration formulas with a temporary price adjustment.'],
    brands: ['The Six Houses | Élora Skin', 'Explore the six internal houses behind the Élora Skin template.'],
    collections: ['Collections | Élora Skin', 'Curated edits from the free Élora Skin eCommerce template.'],
    'skincare-guides': ['Skin Studies | Élora Skin', 'Twenty-one practical skincare guides from the Élora demonstration.'],
    about: ['About Élora Skin', 'The story and approach behind the Élora Skin demonstration brand.'],
    contact: ['Contact Élora Skin', 'Contact the demonstration Élora Skin studio.'],
    faqs: ['FAQs | Élora Skin', 'Questions about the Élora Skin demo, orders, delivery, downloads and boundaries.'],
    'shipping-policy': ['Shipping Policy | Élora Skin', 'Delivery configuration and demonstration shipping terms.'],
    'return-policy': ['Return & Refund Policy | Élora Skin', 'Demonstration return, hygiene and refund terms.'],
    'privacy-policy': ['Privacy Policy | Élora Skin', 'How the demonstration handles browser-local data and privacy.'],
    terms: ['Terms & Conditions | Élora Skin', 'Terms for the Élora Skin frontend demonstration.'],
    search: ['Search | Élora Skin', 'Search the Élora Skin demonstration catalogue.'],
    'order-tracking': ['Order Tracking | Élora Skin', 'Track a demonstration order with the simulated timeline.'],
    sitemap: ['Sitemap | Élora Skin', 'Complete index of the Élora Skin eCommerce template demo.'],
  };
  if (map[clean]) {
    return { title: map[clean][0], description: map[clean][1] };
  }
  if (segments[0] === 'brands') {
    return { title: 'The Six Houses | Élora Skin', description: 'Explore the internal houses of the Élora Skin template.' };
  }
  return {
    title: `${titleCase(clean)} | Élora Skin`,
    description: 'A page from the free Élora Skin eCommerce website template demonstration.',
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
