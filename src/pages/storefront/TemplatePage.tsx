import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ClipboardList,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Heart,
  LayoutDashboard,
  Layers,
  Lock,
  Mail,
  MessageCircle,
  Package,
  Palette,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { developer, templateConfig } from '../../config/developer';
import { usePageMeta, useStructuredData } from '../../hooks/usePageMeta';
import { SmartImage } from '../../components/ui/SmartImage';

const included = [
  {
    icon: Store,
    title: 'Premium storefront',
    body: 'A campaign-led homepage, five category pages, shop, product detail, search, wishlist, compare, collections and editorial brand pages.',
  },
  {
    icon: Package,
    title: '44 complete products',
    body: 'Real product names, descriptions, benefits, ingredients, sizes, SKUs, inventory, SEO fields and two-image galleries — not Lorem ipsum.',
  },
  {
    icon: LayoutDashboard,
    title: 'Admin dashboard',
    body: 'Products, categories, brands, orders, customers, inventory, reviews, coupons, banners, collections, guides and store settings with Recharts analytics.',
  },
  {
    icon: ClipboardList,
    title: 'Customer account',
    body: 'Orders, tracking, addresses, profile, security, returns, support and settings backed by clearly labelled localStorage demo state.',
  },
  {
    icon: ShoppingBag,
    title: 'Cart & checkout',
    body: 'Quantity controls, courier options, coupon validation, Pakistani phone/address validation, demo order creation and confirmation.',
  },
  {
    icon: Palette,
    title: 'Light & dark themes',
    body: 'Full token-driven CSS theming with system-preference detection, a persisted user preference and charts styled for both modes.',
  },
  {
    icon: Smartphone,
    title: 'Responsive by design',
    body: 'Mobile navigation, sticky filter rails, dashboard drawers, fluid type and layouts tested from small phones to large desktops.',
  },
  {
    icon: FileText,
    title: 'SEO & content architecture',
    body: 'Typed data, per-page metadata, product structured data, guides, sitemap, robots.txt, generated OG imagery and accessible semantic markup.',
  },
];

const stack = ['React 19', 'TypeScript', 'React Router DOM', 'Vanilla CSS', 'Framer Motion', 'Lucide React', 'Recharts', 'React Hook Form', 'Zod', 'Zustand', 'Vite'];

const faqs = [
  {
    q: 'Is this eCommerce website template really free?',
    a: 'Yes. The source code is published under the MIT license. You can download the ZIP, clone it, modify it and use it for personal or commercial projects. No paid license, account or checkout is required to download it.',
  },
  {
    q: 'What is included in the download?',
    a: 'A complete React + TypeScript frontend: 44 skincare products, 5 categories, 6 internal houses, 21 skincare guides, 6 curated collections, 10 campaign visuals, a customer account area, a full admin dashboard, cart, demo checkout, search, filters, wishlist, compare, light/dark themes and documentation.',
  },
  {
    q: 'Does it require a backend?',
    a: 'No backend is required to explore the demo. Cart, wishlist, demo orders, accounts and admin changes are stored in the browser via localStorage. Real authentication, payments, order persistence, email and courier tracking require production integrations.',
  },
  {
    q: 'How do I run the template locally?',
    a: 'Clone or download the repository, run npm install, then npm run dev. Use npm run build for the production build. The README documents commands, demo accounts, architecture and GitHub Pages deployment.',
  },
  {
    q: 'Can I use it for my own skincare brand?',
    a: 'Yes. The brand name, colours, catalogue, imagery and business settings are centralized so they can be replaced. Product specifications, ingredient lists and policies are demonstration content and must be reviewed by the business before publication.',
  },
  {
    q: 'Can you customise it for me?',
    a: 'Yes. I am available for premium design work, rebranding, full-stack integrations, migrations and end-to-end eCommerce builds. Reach me through the portfolio contact page, email or WhatsApp.',
  },
];

export const TemplatePage = () => {
  usePageMeta({
    title: 'Free eCommerce Website Template — React + TypeScript Download',
    description:
      'Download a free premium eCommerce website template built with React, TypeScript and vanilla CSS. 44 products, customer dashboard, admin dashboard, search, cart, checkout, dark mode and GitHub Pages deployment.',
    image: '/og-glowvia-skincare-template.jpg',
    path: '/free-ecommerce-website-template',
    keywords:
      'free ecommerce website, free ecommerce website template, download ecommerce website, react ecommerce template, typescript ecommerce, skincare ecommerce website, free admin dashboard template, github pages ecommerce, open source ecommerce frontend',
  });

  useStructuredData({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: templateConfig.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: templateConfig.liveUrl,
        downloadUrl: templateConfig.downloadUrl,
        sameAs: [templateConfig.repoUrl, templateConfig.liveUrl],
        description:
          'A free, premium, single-brand skincare eCommerce frontend built with React, TypeScript, React Router DOM, vanilla CSS, Framer Motion, Recharts and Zustand.',
        isAccessibleForFree: true,
        license: templateConfig.licenseUrl,
        programmingLanguage: ['TypeScript', 'CSS', 'HTML'],
        featureList: [
          'Premium storefront',
          '44-product demo catalogue',
          'Customer account dashboard',
          'Admin dashboard and CRUD',
          'Search, filters and comparison',
          'Cart and validated demo checkout',
          'Light and dark themes',
          'GitHub Pages ready',
        ],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
        author: { '@type': 'Person', name: developer.name, url: developer.portfolio },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  });

  return (
    <div className="template-page">
      <header className="template-hero">
        <div className="container template-hero__grid">
          <div className="template-hero__copy">
            <p className="eyebrow">Free & open source · MIT license · React + TypeScript</p>
            <h1>
              An entire eCommerce frontend. <em>Free to download.</em>
            </h1>
            <p className="template-hero__intro">
              A complete, premium single-brand skincare storefront with a customer account area and an admin dashboard. Built with React, TypeScript and vanilla CSS. Download the source, rebrand it, and make it yours.
            </p>
            <div className="template-hero__actions">
              <a href={templateConfig.downloadUrl} className="btn btn--solid" target="_blank" rel="noreferrer">
                <Download size={15} /> Download free template
              </a>
              <a href={templateConfig.repoUrl} className="btn btn--outline" target="_blank" rel="noreferrer">
                <FolderGit2 size={15} /> View on GitHub <ArrowUpRight size={13} />
              </a>
              <Link to="/" className="btn btn--ghost">Live storefront demo</Link>
            </div>
            <div className="template-hero__meta">
              <span><Check size={13} /> No paid license</span>
              <span><Check size={13} /> 44 products included</span>
              <span><Check size={13} /> GitHub Pages ready</span>
            </div>
          </div>
          <div className="template-hero__visual">
            <div className="template-hero__shot template-hero__shot--main">
              <SmartImage src="/images/template/storefront-home.webp" alt="Screenshot of the Glowvia Skin premium eCommerce storefront homepage" aspect="16 / 10" priority />
              <span>Storefront</span>
            </div>
            <div className="template-hero__shot template-hero__shot--float">
              <SmartImage src="/images/template/admin-dashboard.webp" alt="Screenshot of the admin dashboard with Recharts analytics" aspect="16 / 10" />
              <span>Admin dashboard</span>
            </div>
            <span className="template-hero__tag">React 19 · TypeScript</span>
          </div>
        </div>
      </header>

      <section className="template-section">
        <div className="container">
          <div className="template-section__head">
            <div>
              <p className="eyebrow">What is in the download</p>
              <h2>A complete storefront, not a homepage mockup.</h2>
            </div>
            <p>
              Everything you need to explore a real eCommerce interface: catalogue, content, shopping flow, account area and admin operations. All with typed data and documented boundaries.
            </p>
          </div>
          <div className="template-feature-grid">
            {included.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="template-feature" key={feature.title}>
                  <Icon size={20} aria-hidden="true" />
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="template-section template-section--dark">
        <div className="container template-showcase">
          <div className="template-showcase__media">
            <SmartImage src="/images/template/skin-studies.webp" alt="Editorial Skin Studies section from the template" aspect="4 / 3" />
            <span className="template-showcase__label">Editorial cycles built in</span>
          </div>
          <div className="template-showcase__copy">
            <p className="eyebrow">Designed as a brand, not a UI kit</p>
            <h2>Premium art direction, included.</h2>
            <p>
              The template ships with an editorial skincare identity: custom typographic systems, 130 generated campaign and product visuals, a warm ivory and forest palette, sharp editorial rules and restrained motion.
            </p>
            <ul>
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href={templateConfig.repoUrl} target="_blank" rel="noreferrer" className="btn btn--light">
              Read the source <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="template-section">
        <div className="container template-start">
          <div>
            <p className="eyebrow">Start in under two minutes</p>
            <h2>Clone it. Run it. Make it yours.</h2>
            <p className="template-start__intro">
              Node.js is the only prerequisite. The project uses Vite, so the development server starts instantly and production builds are static files ready for GitHub Pages, Netlify, Vercel or any host.
            </p>
            <div className="template-code">
              <div className="template-code__bar"><span>terminal</span><span>bash</span></div>
              <pre><code>{templateConfig.installCommands}</code></pre>
            </div>
            <div className="template-hero__actions">
              <a href={templateConfig.downloadUrl} className="btn btn--solid" target="_blank" rel="noreferrer"><Download size={15} /> Download ZIP</a>
              <a href={templateConfig.repoUrl} className="btn btn--outline" target="_blank" rel="noreferrer"><FolderGit2 size={15} /> Clone repository</a>
            </div>
          </div>
          <aside className="template-side">
            <div className="template-side__card">
              <p className="eyebrow">Demo accounts</p>
              <div><span>Customer</span><code>customer@glowvia.example</code><span>Password</span><code>demo1234</code></div>
              <div><span>Admin</span><code>admin@glowvia.example</code><span>Password</span><code>demo1234</code></div>
              <p>Demo sessions are frontend-only. No password or card data is stored.</p>
            </div>
            <div className="template-side__card">
              <p className="eyebrow">Good to know</p>
              <ul className="template-check-list">
                <li><Check size={13} /> MIT licensed source</li>
                <li><Check size={13} /> No backend required for the demo</li>
                <li><Check size={13} /> 130 local generated images</li>
                <li><Check size={13} /> Documented production boundaries</li>
                <li><Check size={13} /> Deploys as a static site</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="template-section template-section--soft">
        <div className="container template-detail-grid">
          <div>
            <p className="eyebrow">Architecture</p>
            <h2>Clean, feature-based React.</h2>
            <p>
              Separate stores for shop, catalogue, account and UI; typed domain models; reusable form and dashboard primitives; code-split account and admin routes; and central business configuration so the brand can be replaced without hunting through components.
            </p>
            <div className="template-tech-grid">
              <span><Code2 size={15} /> TypeScript data models</span>
              <span><Layers size={15} /> Feature-based structure</span>
              <span><Palette size={15} /> CSS token system</span>
              <span><Search size={15} /> Search &amp; filters</span>
              <span><Database size={15} /> Zustand + localStorage</span>
              <span><ShieldCheck size={15} /> Accessible primitives</span>
            </div>
          </div>
          <div className="template-license">
            <span><ShieldCheck size={20} /></span>
            <p className="eyebrow">MIT license</p>
            <h3>Use it, change it, ship it.</h3>
            <p>
              The source is free for personal and commercial projects. The Glowvia name, skincare content, reviews and business details are demonstration placeholders and should be replaced with your own approved content.
            </p>
            <a href={templateConfig.licenseUrl} target="_blank" rel="noreferrer" className="text-link">Read the MIT license <ExternalLink size={13} /></a>
          </div>
        </div>
      </section>

      <section className="template-section">
        <div className="container">
          <div className="template-section__head">
            <div>
              <p className="eyebrow">Frequently asked</p>
              <h2>Questions before you download.</h2>
            </div>
            <p>Everything you need to know about running, customising and extending the template.</p>
          </div>
          <div className="template-faqs">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="template-hire">
        <div className="container template-hire__inner">
          <div>
            <p className="eyebrow">Need something custom?</p>
            <h2>Make this yours — or start something <em>new.</em></h2>
            <p>
              I design and build premium websites with complete integrations: custom storefronts, dashboards, authentication, payments, databases, APIs and deployment. If you want this template rebranded for your business or a full production build, let’s talk.
            </p>
            <div className="template-hire__links">
              <a href={developer.contact} target="_blank" rel="noreferrer" className="btn btn--light"><BriefcaseBusiness size={15} /> Hire the developer</a>
              <a href={developer.projectIndex} target="_blank" rel="noreferrer" className="btn btn--ghost btn--ghost-light">See all projects <ArrowUpRight size={14} /></a>
            </div>
            <div className="template-hire__contact">
              <a href={`mailto:${developer.email}`}><Mail size={14} /> {developer.email}</a>
              <a href={developer.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={14} /> WhatsApp {developer.whatsappDisplay}</a>
            </div>
          </div>
          <div className="template-hire__stamp">
            <span className="template-hire__mark">G</span>
            <p>Designed and developed by</p>
            <a href={developer.portfolio} target="_blank" rel="noreferrer">{developer.name} <ArrowUpRight size={13} /></a>
            <span>Premium websites · full-stack integrations · product design</span>
          </div>
        </div>
      </section>

      <section className="template-final">
        <div className="container">
          <p className="eyebrow">Free eCommerce website template</p>
          <h2>Start with a <em>finished</em> interface.</h2>
          <p>Download the full source, explore the live demo, or get in touch about a custom build.</p>
          <div className="template-final__actions">
            <a href={templateConfig.downloadUrl} className="btn btn--solid" target="_blank" rel="noreferrer"><Download size={15} /> Download free template</a>
            <a href={templateConfig.repoUrl} className="btn btn--outline" target="_blank" rel="noreferrer"><FolderGit2 size={15} /> GitHub repository</a>
            <Link to="/" className="btn btn--ghost">Explore the demo <ArrowRight size={14} /></Link>
          </div>
          <div className="template-final__meta">
            <span><Store size={13} /> 44 products</span>
            <span><LayoutDashboard size={13} /> Admin dashboard</span>
            <span><BookOpen size={13} /> 21 guides</span>
            <span><Heart size={13} /> Single-brand, not a marketplace</span>
            <span><Lock size={13} /> No secrets in the repo</span>
            <span><Sparkles size={13} /> MIT licensed</span>
          </div>
        </div>
      </section>
    </div>
  );
};
