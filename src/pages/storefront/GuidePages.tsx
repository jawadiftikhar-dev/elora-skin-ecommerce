import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { usePageMeta, useStructuredData } from '../../hooks/usePageMeta';
import { SITE_URL } from '../../config/site';
import { Breadcrumbs, EmptyState, SectionHeading } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { CampaignBanner } from '../../components/common/CampaignBanner';
import { formatPrice } from '../../utils/format';

const PAGE_SIZE = 9;

export const GuidesPage = () => {
  usePageMeta({
    title: 'Skin Studies | Glowvia Skin',
    description: 'Twenty-one practical skincare guides on skin types, routines, layering, active ingredients, barrier care and seasonal climate.',
    image: '/images/campaign/skin-guides.webp',
    path: '/skincare-guides',
  });
  const guides = useCatalogStore((state) => state.guides);
  const banners = useCatalogStore((state) => state.banners);
  const [topic, setTopic] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const topics = useMemo(() => ['All', ...Array.from(new Set(guides.map((guide) => guide.topic)))], [guides]);
  const filtered = topic === 'All' ? guides : guides.filter((guide) => guide.topic === topic);
  const shown = filtered.slice(0, visible);
  const banner = banners.find((entry) => entry.id === 'skin-studies' && entry.active !== false);

  return (
    <div className="page-shell">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Skin Studies' }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">Glowvia Skin Studies · Education, not diagnosis</p>
              <h1>Better skin begins with <em>better questions.</em></h1>
              <p className="page-hero__description">
                Twenty-one practical guides on understanding skin, building a routine, layering ingredients and adjusting for Pakistan's climate. No promises of transformation, no medical claims.
              </p>
            </div>
            <div className="page-hero__aside">
              <span><strong>{guides.length}</strong> studies</span>
              <span>Written for the demonstration catalogue</span>
              <span>Reviewed content required before publication</span>
            </div>
          </div>
        </div>
      </header>

      {banner && (
        <div className="container" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)' }}>
          <CampaignBanner banner={banner} size="wide" />
        </div>
      )}

      <section className="section">
        <div className="container">
          <div className="guide-topic-filter" role="group" aria-label="Filter guides by topic">
            {topics.map((entry) => (
              <button key={entry} type="button" className={`topic-chip ${topic === entry ? 'is-active' : ''}`.trim()} aria-pressed={topic === entry} onClick={() => { setTopic(entry); setVisible(PAGE_SIZE); }}>
                {entry}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', gap: '1rem', flexWrap: 'wrap' }}>
            <p className="listing-toolbar__count">{filtered.length} studies</p>
            <p className="eyebrow">Read at your own pace</p>
          </div>
          <div className="guide-grid">
            {shown.map((guide) => (
              <article className="guide-card" key={guide.slug}>
                <Link to={`/skincare-guides/${guide.slug}`} className="guide-card__image" aria-label={`Read ${guide.title}`}>
                  <SmartImage src={guide.image} alt={guide.imageAlt} aspect="3 / 2" />
                </Link>
                <div className="guide-card__body">
                  <div className="guide-card__meta">
                    <span>{guide.topic}</span>
                    <span>{guide.readTime} min read</span>
                  </div>
                  <h2><Link to={`/skincare-guides/${guide.slug}`}>{guide.title}</Link></h2>
                  <p>{guide.subtitle}</p>
                  <Link to={`/skincare-guides/${guide.slug}`} className="text-link">Read the study <ArrowUpRight size={14} /></Link>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <EmptyState compact icon={<BookOpen size={25} />} title="No studies in this topic." description="Choose another topic or view all skin studies." />
          )}
          {visible < filtered.length && (
            <div className="listing-footer">
              <button type="button" className="btn btn--outline" onClick={() => setVisible((value) => value + PAGE_SIZE)}>Load more studies <ArrowRight size={14} /></button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const GuideDetailPage = () => {
  const { slug = '' } = useParams();
  const guides = useCatalogStore((state) => state.guides);
  const products = useCatalogStore((state) => state.products);
  const guide = guides.find((entry) => entry.slug === slug);

  usePageMeta({
    title: guide ? guide.seo.title : 'Guide not found | Glowvia Skin',
    description: guide?.seo.description ?? 'This skin study could not be found.',
    image: guide?.image,
    type: 'article',
    path: `/skincare-guides/${slug}`,
  });

  useStructuredData(
    guide
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.seo.description,
          image: `${SITE_URL}${guide.image}`,
          datePublished: guide.publishedAt,
          author: { '@type': 'Organization', name: 'Glowvia Skin Studio' },
          publisher: { '@type': 'Organization', name: 'Glowvia Skin' },
          mainEntityOfPage: `${SITE_URL}/skincare-guides/${guide.slug}`,
        }
      : null,
  );

  if (!guide) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h1>Study not found</h1>
          <p>This guide may have been removed or renamed in the demonstration admin.</p>
          <Link to="/skincare-guides" className="btn btn--solid">All skin studies</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = guide.relatedProductSlugs
    .map((productSlug) => products.find((product) => product.slug === productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const relatedGuides = guide.relatedGuideSlugs
    .map((guideSlug) => guides.find((entry) => entry.slug === guideSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <div className="guide-detail">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Skin Studies', to: '/skincare-guides' }, { label: guide.title }]} />
        <div className="guide-detail__hero">
          <div>
            <p className="eyebrow">{guide.topic} · Skin Studies</p>
            <h1>{guide.title}</h1>
            <p className="guide-detail__intro">{guide.intro}</p>
            <div className="guide-detail__meta">
              <span>{new Date(guide.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={12} /> {guide.readTime} min read</span>
              <span>Glowvia Skin Studio</span>
            </div>
          </div>
          <div className="guide-detail__image">
            <SmartImage src={guide.image} alt={guide.imageAlt} aspect="4 / 3" priority />
          </div>
        </div>

        <div className="guide-detail__layout">
          <aside className="guide-aside">
            <div className="guide-aside__card">
              <h2>Products mentioned</h2>
              <div className="guide-aside__products">
                {relatedProducts.map((product) => (
                  <Link key={product.id} to={`/product/${product.slug}`} className="guide-aside__product">
                    <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                    <div>
                      <strong>{product.name}</strong>
                      <span>{formatPrice(product.price)} · {product.size}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="guide-aside__card">
              <h2>Continue reading</h2>
              <div className="guide-aside__links">
                {relatedGuides.map((entry) => (
                  <Link key={entry.slug} to={`/skincare-guides/${entry.slug}`}>{entry.title}</Link>
                ))}
              </div>
            </div>
            <div className="guide-aside__card">
              <h2>Shop the routine</h2>
              <p style={{ fontSize: '0.72rem', color: 'var(--ink-3)', lineHeight: 1.6, marginBottom: '0.8rem' }}>A short shelf is easier to keep. Start with a cleanser, a hydrating layer and a barrier cream.</p>
              <Link to="/collections/the-first-shelf" className="text-link" style={{ fontSize: '0.55rem' }}>The First Shelf <ArrowRight size={13} /></Link>
            </div>
          </aside>

          <div>
            <div className="guide-article">
              {guide.sections.map((section) => (
                <section className="guide-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            <div className="guide-aside__card" style={{ marginTop: '2rem' }}>
              <p className="guide-disclaimer">
                This guide is general cosmetic education, not medical advice and not a diagnosis. It does not promise treatment of any skin condition. If you have persistent symptoms, are pregnant or breastfeeding, or use prescription skincare, consult a qualified clinician. Ingredient information on this site is proposed demonstration content requiring approval.
              </p>
            </div>

            <div className="guide-related">
              <SectionHeading eyebrow="Continue reading" title={<>Related <em>studies.</em></>} />
              <div className="guide-grid">
                {relatedGuides.map((entry) => (
                  <article className="guide-card" key={entry.slug}>
                    <Link to={`/skincare-guides/${entry.slug}`} className="guide-card__image">
                      <SmartImage src={entry.image} alt={entry.imageAlt} aspect="3 / 2" />
                    </Link>
                    <div className="guide-card__body">
                      <div className="guide-card__meta"><span>{entry.topic}</span><span>{entry.readTime} min</span></div>
                      <h2 style={{ fontSize: '1.2rem' }}><Link to={`/skincare-guides/${entry.slug}`}>{entry.title}</Link></h2>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {relatedProducts.length > 0 && (
              <div className="guide-related">
                <SectionHeading eyebrow="From the catalogue" title={<>Products in this <em>study.</em></>} />
                <div className="guide-aside__products" style={{ gridTemplateColumns: '1fr 1fr', display: 'grid' }}>
                  {relatedProducts.map((product) => (
                    <Link key={product.id} to={`/product/${product.slug}`} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: '0.7rem', border: '1px solid var(--line)', padding: '0.5rem', alignItems: 'center' }}>
                      <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '0.9rem', display: 'block' }}>{product.name}</strong>
                        <span style={{ fontSize: '0.62rem', color: 'var(--ink-3)' }}>{product.subtitle}</span>
                        <span style={{ display: 'block', fontSize: '0.65rem', fontWeight: 600, marginTop: '0.25rem' }}>{formatPrice(product.price)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
