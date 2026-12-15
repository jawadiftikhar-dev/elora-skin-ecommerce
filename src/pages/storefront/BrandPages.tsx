import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { Breadcrumbs, SectionHeading } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { ProductGrid } from '../../components/products/ProductCard';
import { Badge } from '../../components/ui/ProductBits';

export const BrandsPage = () => {
  usePageMeta({
    title: 'The Six Houses | Glowvia Skin',
    description: 'Explore the six internal Glowvia Skin houses: Atelier, Verdant Study, Serein Rituals, Nocturne Maison, Ruh Botanica and Méridien.',
    image: '/images/brands/glowvia-atelier.webp',
    path: '/brands',
  });
  const brands = useCatalogStore((state) => state.brands);
  const categories = useCatalogStore((state) => state.categories);
  const products = useCatalogStore((state) => state.products);

  return (
    <div className="page-shell">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'The Houses' }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">One brand · six internal houses</p>
              <h1>The Six <em>Houses.</em></h1>
              <p className="page-hero__description">
                Glowvia is a single-brand house, not a marketplace. These six lines are our own formulation studies, each with a distinct point of view. They share a bench, a standard and a shelf.
              </p>
            </div>
            <div className="page-hero__aside">
              <span><strong>06</strong> houses</span>
              <span><strong>{products.length}</strong> formulas across the range</span>
              <span>Every product belongs to one house</span>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="guide-note" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--line)' }}>
            <p className="eyebrow">How to read the houses</p>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-2)', lineHeight: 1.7 }}>
              A house is a point of view, not a separate company. Atelier builds barrier architecture; Verdant Study reads actives; Serein slows the routine down; Nocturne composes fragrance; Ruh Botanica reconsiders cleansing; Méridien formulates for daylight.
            </p>
          </div>

          <div className="brand-editorial-list" style={{ marginTop: '2rem', display: 'grid', gap: '2.5rem' }}>
            {brands.map((brand, index) => {
              const brandProducts = products.filter((product) => product.brandSlug === brand.slug);
              return (
                <article key={brand.slug} className="brand-editorial" style={{ display: 'grid', gridTemplateColumns: index % 2 === 0 ? '0.85fr 1.15fr' : '1.15fr 0.85fr', gap: 'clamp(1.5rem, 4vw, 4rem)', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '2.5rem' }}>
                  <div style={{ order: index % 2 === 0 ? 1 : 2, position: 'relative', border: '1px solid var(--line)' }}>
                    <SmartImage src={brand.image} alt={brand.imageAlt} aspect="4 / 5" />
                    <span className="house-card__number" style={{ position: 'absolute', top: '0.8rem', left: '0.8rem', background: 'var(--paper)', border: '1px solid var(--line)', padding: '0.25rem 0.45rem', fontSize: '0.5rem', letterSpacing: '0.09em' }}>{brand.number}</span>
                  </div>
                  <div style={{ order: index % 2 === 0 ? 2 : 1 }}>
                    <p className="eyebrow">{brand.label} · {brandProducts.length} formulas</p>
                    <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)', margin: '0.6rem 0' }}>{brand.name}</h2>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--sage-deep)', marginBottom: '0.8rem' }}>{brand.tagline}</p>
                    <p style={{ fontSize: '0.84rem', lineHeight: 1.7, color: 'var(--ink-2)', maxWidth: '54ch' }}>{brand.description}</p>
                    <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', margin: '1rem 0 1.2rem' }}>
                      {brand.categories.map((categorySlug) => {
                        const category = categories.find((entry) => entry.slug === categorySlug);
                        return category ? <Badge key={categorySlug} tone="sand">{category.name}</Badge> : null;
                      })}
                      {brand.signatureIngredients.slice(0, 3).map((ingredient) => <Badge key={ingredient} tone="neutral">{ingredient}</Badge>)}
                    </div>
                    <Link to={`/brands/${brand.slug}`} className="btn btn--outline">Explore {brand.name} <ArrowRight size={14} /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="A note on structure"
            title={<>Curated, not <em>crowded.</em></>}
            description="These houses are fictional product lines created for this demonstration. They are not third-party brand affiliations. Every name, story and formula description requires business approval before launch."
            action={{ label: 'Read about Glowvia', to: '/about' }}
          />
        </div>
      </section>
    </div>
  );
};

export const BrandDetailPage = () => {
  const { slug = '' } = useParams();
  const brand = useCatalogStore((state) => state.brands.find((entry) => entry.slug === slug));
  const products = useCatalogStore((state) => state.products);
  const categories = useCatalogStore((state) => state.categories);
  usePageMeta({
    title: brand ? `${brand.name} | Glowvia Skin` : 'House not found | Glowvia Skin',
    description: brand?.description ?? 'This house could not be found.',
    image: brand?.image,
    path: `/brands/${slug}`,
  });

  if (!brand) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h1>House not found</h1>
          <p>This house may have been renamed or removed in the demo admin.</p>
          <Link to="/brands" className="btn btn--solid">All houses <ArrowRight size={15} /></Link>
        </div>
      </div>
    );
  }

  const featured = products.filter((product) => product.brandSlug === brand.slug);
  const featuredBySlug = brand.featuredProductSlugs
    .map((productSlug) => products.find((product) => product.slug === productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div className="page-shell">
      <section className="brand-hero-grid">
        <div className="brand-hero-grid__copy">
          <Breadcrumbs items={[{ label: 'The Houses', to: '/brands' }, { label: brand.name }]} />
          <p className="eyebrow" style={{ marginTop: '1.5rem' }}>{brand.number} · {brand.label}</p>
          <h1>{brand.name}</h1>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--sage-deep)', marginBottom: '1rem' }}>{brand.tagline}</p>
          <p>{brand.description}</p>
          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginTop: '1.4rem' }}>
            {brand.categories.map((categorySlug) => {
              const category = categories.find((entry) => entry.slug === categorySlug);
              return category ? <Link key={categorySlug} to={`/category/${categorySlug}`}><Badge tone="sand">{category.name}</Badge></Link> : null;
            })}
          </div>
        </div>
        <div className="brand-hero-grid__media">
          <SmartImage src={brand.image} alt={brand.imageAlt} priority />
          <span className="ritual__stamp">{brand.number} · {brand.philosophy}</span>
        </div>
      </section>

      <section className="container section">
        <div className="page-hero__grid" style={{ alignItems: 'start' }}>
          <div>
            <p className="eyebrow">The house story</p>
            <h2 style={{ fontSize: 'var(--step-4)', margin: '0.8rem 0 1.2rem', maxWidth: '16ch' }}>A point of view, <em>not a SKU.</em></h2>
            <div className="prose">
              {brand.story.map((paragraph) => <p key={paragraph.slice(0, 30)}>{paragraph}</p>)}
            </div>
          </div>
          <div className="brand-detail-meta" style={{ marginTop: 0 }}>
            <div>
              <h2>Signature ingredients</h2>
              <ul>{brand.signatureIngredients.map((ingredient) => <li key={ingredient}><Badge tone="neutral">{ingredient}</Badge></li>)}</ul>
            </div>
            <div>
              <h2>Philosophy</h2>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem', color: 'var(--ink)' }}>“{brand.philosophy}”</p>
              <h2 style={{ marginTop: '1.2rem' }}>In the range</h2>
              <p>{featured.length} formulas · {brand.categories.map((slug) => categories.find((c) => c.slug === slug)?.name).filter(Boolean).join(', ')}</p>
            </div>
          </div>
        </div>
      </section>

      {featuredBySlug.length > 0 && (
        <section className="section section--tinted">
          <div className="container">
            <SectionHeading eyebrow="Selected by the house" title={<>The <em>signature</em> shelf.</>} action={{ label: `Shop all ${brand.name}`, to: '/shop' }} />
            <ProductGrid products={featuredBySlug} />
          </div>
        </section>
      )}

      <section className="container section">
        <SectionHeading eyebrow="The complete range" title={<>Every formula from <em>{brand.name}.</em></>} />
        <ProductGrid products={featured} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <Link to="/brands" className="btn btn--outline">All six houses</Link>
          <Link to="/skincare-guides" className="text-link">Read the skin studies <ArrowUpRight size={14} /></Link>
        </div>
      </section>
    </div>
  );
};
