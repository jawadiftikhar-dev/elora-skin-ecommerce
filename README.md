# Glowvia Skin — Free Premium eCommerce Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/glowvia-skincare-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/glowvia-skincare-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/glowvia.html](https://docs.jawadiftikhar.com/docs/glowvia.html) - setup, customisation, deployment and connecting real data.

**React 19 · TypeScript · React Router DOM · Vanilla CSS · MIT License**

A complete, premium, single-brand skincare eCommerce frontend — built as a real product, not a homepage mockup. Free to download, fork and customise.

[![Deploy to GitHub Pages](https://github.com/jawadcraft/glowvia-skincare-template/actions/workflows/deploy.yml/badge.svg)](https://github.com/jawadcraft/glowvia-skincare-template/actions/workflows/deploy.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-20302a.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-a6b49c.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-252725.svg)](https://www.typescriptlang.org/)

**Live demo:** https://glowvia.jawadiftikhar.com/  
**Template guide:** https://glowvia.jawadiftikhar.com/free-ecommerce-website-template/  
**Source code:** https://github.com/jawadcraft/glowvia-skincare-template

![Glowvia Skin storefront](public/images/template/storefront-home.webp)

## Hire the developer

**Want this template customised for your brand — or a complete website with real integrations?**

I design and build premium websites and eCommerce experiences with full production integration: authentication, databases, payments, APIs, admin systems, SEO and deployment.

- **Start a project:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 6987496](https://wa.me/923076987496)
- **Portfolio / all projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

Whether you need this template rebranded, a skin of your own, or an entirely new website with full backend integrations and premium design — I can build it end to end.

## What you get

A production-quality **React + TypeScript eCommerce frontend template** covering the complete customer and operator experience.

### Storefront
- Art-directed homepage with hero, category index, bestsellers, new arrivals, six houses, featured collection, Skin Studies reading room, ingredient storytelling, campaigns, testimonials, newsletter and social strip.
- Shop all, five category pages, filtered product listings, sorting, load more and quick view.
- Full product pages with gallery, thumbnails, zoom/lightbox, benefits, ingredients, directions, delivery information, demo reviews and related products.
- Search overlay, URL-addressable search results, wishlist, comparison and recently viewed.
- Cart with quantity controls, coupon validation, shipping estimates and totals.
- Validated checkout with Pakistani cities, phone formatting, address fields, COD/bank transfer configuration and demo order creation.
- Order confirmation, demo tracking, policies, FAQs, contact and 404.
- 6 internal houses, 6 curated collections and 21 educational skin guides.

### Customer dashboard
- Account overview with demo order statistics and activity.
- Orders, order details, simulated tracking, addresses, payment preference, wishlist, reviews, profile, security, returns, support and settings.
- Review and return flows are clearly marked as demonstration state.

### Admin dashboard
- KPIs, revenue and order charts with Recharts.
- Product management with full create/edit/delete and publishing status.
- Categories, brands, inventory, orders, customers, reviews, coupons, discounts, banners, collections, skincare guides, marketing, analytics, reports and settings.
- Functional CSV exports and browser-generated reports.
- Shared storefront state: admin edits appear immediately.

### Design & engineering
- Premium editorial art direction with Playfair Display + Manrope.
- 130 generated product and campaign images.
- Complete light and dark themes using CSS custom properties.
- Responsive from small mobile to large desktop.
- Accessible forms, dialogs, drawers, navigation and focus states.
- Framer Motion with reduced-motion support.
- Feature-based architecture with typed domain models.
- Code-split admin and customer account routes.

![Admin dashboard](public/images/template/admin-dashboard.webp)

## Technology stack

| Layer | Choice |
|---|---|
| UI | React 19 + TypeScript |
| Routing | React Router DOM |
| Styles | Vanilla CSS with tokens and themes |
| Motion | Framer Motion |
| Icons | Lucide React |
| Charts | Recharts |
| Forms | React Hook Form + Zod |
| State | Zustand + localStorage |
| Build | Vite |
| Deployment | GitHub Pages via GitHub Actions |

No Tailwind, Bootstrap, Material UI, Chakra UI or utility-first framework is used.

## Quick start

```bash
git clone https://github.com/jawadcraft/glowvia-skincare-template.git
cd glowvia-skincare-template
npm install
npm run dev
```

Open the local URL shown by Vite.

```bash
npm run build      # TypeScript build + production bundle
npm run preview    # preview the production build
npm run sitemap    # regenerate public/sitemap.xml
```

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Customer | `customer@glowvia.example` | `demo1234` |
| Admin | `admin@glowvia.example` | `demo1234` |

Use the one-click buttons on `/login`, or open `/admin` to be redirected to the demo sign-in. Passwords are never stored; only a demonstration session flag is kept in localStorage.

## Project structure

```text
src/
  components/        layout, navigation, products, forms, orders, admin, UI
  config/            brand, site, payments, shipping, developer
  data/              44 products, categories, brands, collections, 21 guides, banners, seed
  hooks/             page metadata, UI behaviour, structured data
  pages/             storefront, account, admin
  routes/            React Router, protected routes and code-split boundaries
  stores/            Zustand shop, catalogue, account and UI stores
  styles/            variables, themes, global, components, pages, account, admin
  types/             shared domain models
  utils/             formatting, commerce, analytics, assets
```

## Free template SEO and discoverability

This repository is intentionally published as a **free eCommerce website template** so other developers can learn from it, download it and build their own storefronts.

If you are searching for:
- a free eCommerce website template
- a React and TypeScript eCommerce frontend
- a skincare website template with a customer and admin dashboard
- an open-source eCommerce UI with search, filters, cart and checkout
- a static eCommerce demo deployable on GitHub Pages

the full source is free under the MIT license. The live template guide lives at `/free-ecommerce-website-template` and includes an FAQ, download links, demo credentials and customisation notes.

Ranking for highly competitive terms is never guaranteed, but the repo includes a keyword-focused title, meta description, Open Graph image, sitemap, robots.txt, canonical URLs, structured data, descriptive headings and crawlable template content.

## Visual assets

All 130 visual assets in `public/images` were created by **Jawad Iftikhar** for Glowvia Skin. They are stored locally and compressed to approximately 6.3 MB.

The imagery is the property of Glowvia Skin and is licensed by Jawad Iftikhar: it is not covered by the MIT license and may not be reused without written permission.

## Deploy to GitHub Pages

The repo includes `.github/workflows/deploy.yml`. On every push to `main`:

1. Dependencies are installed with `npm ci`.
2. The project is built with `VITE_BASE_PATH=/` and `VITE_SITE_URL=https://glowvia.jawadiftikhar.com`, then the sitemap routes are pre-rendered as static HTML shells.
3. The `dist` folder is uploaded and deployed to GitHub Pages.

The app uses BrowserRouter with a SPA `404.html` fallback for deep links. Enable **Settings → Pages → Source: GitHub Actions** if it is not enabled automatically.

The production site is served from the custom domain `https://glowvia.jawadiftikhar.com/` (root base path). `public/CNAME` contains `glowvia.jawadiftikhar.com`, the DNS record is `glowvia` CNAME → `jawadcraft.github.io`, and `public/404.html` keeps zero path segments so deep links resolve at the domain root.

For a fork on a different host or project subpath, update `VITE_BASE_PATH`, `VITE_SITE_URL`, `SITE_URL` fallback in `src/config/site.ts`, `scripts/generate-sitemap.mjs`, `public/CNAME`, `public/robots.txt` and `public/404.html`.

## Demo boundaries

This is a frontend demonstration, not a live store.

- Cart, wishlist, comparison, recently viewed, theme, demo accounts, orders and admin changes are stored in localStorage.
- No payment is processed.
- No courier booking or live tracking exists.
- No email or SMS messages are sent.
- Demo authentication is not production authorization.
- Product specifications, ingredient lists, reviews and policies are proposed demonstration content and require business approval.
- Real deployment requires secure authentication, a database, payment provider, transactional messaging, courier integration, analytics consent and legal review.

## License

MIT © 2026 [Jawad Iftikhar](https://www.jawadiftikhar.com). See [LICENSE](LICENSE).

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Glowvia Skin and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
