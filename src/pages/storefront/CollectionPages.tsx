import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { Breadcrumbs, SectionHeading } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { ProductGrid } from '../../components/products/ProductCard';

export const CollectionsPage = () => {
  usePageMeta({
    title: 'Collections | Glowvia Skin',
    description: 'Curated Glowvia Skin collections for barrier care, humid weather, brightening, fragrance and gifting.',
    image: '/images/campaign/barrier-ritual.webp',
    path: '/collections',
  });
  const collections = useCatalogStore((state) => state.collections);
  const products = useCatalogStore((state) => state.products);

  return (
    <div className="page-shell">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Collections' }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">Edits, not algorithms</p>
              <h1>Considered <em>collections.</em></h1>
              <p className="page-hero__description">
                Small, purposeful edits that take the decision out of the shelf. Each collection groups formulas that work together, with a note on how to use them and who they might suit.
              </p>
            </div>
            <div className="page-hero__aside">
              <span><strong>{collections.length}</strong> curated edits</span>
              <span>Built from {products.length} formulas across six houses</span>
              <span>No time-limited urgency language</span>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="collection-grid">
            {collections.map((collection) => (
              <article className="collection-card" key={collection.slug}>
                <SmartImage src={collection.image} alt={`${collection.name} collection`} aspect="16 / 10" />
                <div className="collection-card__body">
                  <span className="collection-card__index">Edit {collection.index} · {collection.productSlugs.length} formulas</span>
                  <h2>{collection.name}</h2>
                  <p>{collection.description}</p>
                  <Link to={`/collections/${collection.slug}`} className="text-link">Open the edit <ArrowRight size={13} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="How the edits work" title={<>Fewer decisions, <em>better ones.</em></>} description="Collections do not change the formulas; they change the order in which you discover them. Every product still belongs to its own house and retains its full ingredient and use information." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              ['01', 'Start with a foundation', 'Barrier care or a first shelf. Learn what comfortable skin feels like before adding actives.'],
              ['02', 'Adjust for the season', 'Humidity asks for lighter textures; air-conditioning asks for richer ones. Change one layer at a time.'],
              ['03', 'Add a single study', 'Brightening, renewal or fragrance. One new idea at a time, with room to observe how skin responds.'],
            ].map(([index, title, text]) => (
              <div key={index} className="about-value">
                <span>{index}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const CollectionDetailPage = () => {
  const { slug = '' } = useParams();
  const collections = useCatalogStore((state) => state.collections);
  const products = useCatalogStore((state) => state.products);
  const brands = useCatalogStore((state) => state.brands);
  const collection = collections.find((entry) => entry.slug === slug);
  usePageMeta({
    title: collection ? `${collection.name} | Glowvia Skin` : 'Collection not found | Glowvia Skin',
    description: collection?.description ?? 'This collection could not be found.',
    image: collection?.image,
    path: `/collections/${slug}`,
  });

  if (!collection) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h1>Edit not found</h1>
          <p>This collection may have been renamed or removed in the demo admin.</p>
          <Link to="/collections" className="btn btn--solid">All collections</Link>
        </div>
      </div>
    );
  }

  const collectionProducts = collection.productSlugs
    .map((productSlug) => products.find((product) => product.slug === productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const houses = Array.from(new Set(collectionProducts.map((product) => product.brandSlug)));

  return (
    <div className="page-shell">
      <div className="container" style={{ paddingTop: '1.4rem' }}>
        <Breadcrumbs items={[{ label: 'Collections', to: '/collections' }, { label: collection.name }]} />
      </div>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(2rem, 5vw, 5rem)', alignItems: 'center', paddingBlock: 'clamp(1.5rem, 4vw, 3.5rem)', borderBottom: '1px solid var(--line)' }}>
        <div>
          <p className="eyebrow">Collection {collection.index} · {collectionProducts.length} formulas</p>
          <h1 style={{ fontSize: 'clamp(2.8rem, 5.4vw, 5rem)', margin: '0.9rem 0' }}>{collection.name}</h1>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(1.2rem, 2vw, 1.55rem)', color: 'var(--sage-deep)', marginBottom: '1.2rem' }}>{collection.tagline}</p>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--ink-2)', maxWidth: '56ch' }}>{collection.editorial}</p>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '1.4rem' }}>
            {houses.map((houseSlug) => {
              const house = brands.find((brand) => brand.slug === houseSlug);
              return <Link key={houseSlug} to={`/brands/${houseSlug}`} className="text-link" style={{ fontSize: '0.58rem' }}>{house?.name ?? houseSlug}</Link>;
            })}
          </div>
        </div>
        <div style={{ position: 'relative', border: '1px solid var(--line)' }}>
          <SmartImage src={collection.image} alt={`${collection.name} campaign imagery`} aspect="4 / 3" priority />
          <span className="ritual__stamp">Edit {collection.index} · {collection.name}</span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The edit" title={<>Everything in <em>one place.</em></>} description="Add products individually or use the collection as a guide. Product sizes and stock are shown on each detail page." />
          <ProductGrid products={collectionProducts} />
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="A note from the studio" title={<>Use it as a <em>starting point.</em></>} />
          <div className="prose" style={{ maxWidth: '72ch', marginInline: 'auto' }}>
            <p>{collection.description}</p>
            <p>If a product is not suitable for your skin, you can buy the rest of the edit individually. None of these formulas are treatments for a diagnosed skin condition, and none are a substitute for clinical advice. Introduce one new product at a time and pause if your skin feels uncomfortable.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
            <Link to="/collections" className="btn btn--outline">Explore other edits</Link>
            <Link to="/skincare-guides" className="btn btn--solid">Read the Skin Studies <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};
