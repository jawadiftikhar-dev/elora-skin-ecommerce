import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock3, Leaf, MoveUpRight, Sparkles } from 'lucide-react';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useReduced } from '../../hooks/useUI';
import { ProductGrid } from '../../components/products/ProductCard';
import { SectionHeading } from '../../components/ui/Editorial';
import { NewsletterForm } from '../../components/ui/NewsletterForm';
import { CampaignBanner } from '../../components/common/CampaignBanner';
import { formatPrice } from '../../utils/format';
import { testimonials } from '../../data/seed';
import { SmartImage } from '../../components/ui/SmartImage';

const socialTiles = [
  { src: '/images/guides/face-masks-guide.webp', label: 'The mask ritual', to: '/skincare-guides/face-masks-guide' },
  { src: '/images/brands/meridien.webp', label: 'Daylight, edited', to: '/brands/meridien' },
  { src: '/images/campaign/founders-note.webp', label: 'From the studio', to: '/about' },
  { src: '/images/guides/sunscreen-application-basics.webp', label: 'The last step', to: '/skincare-guides/sunscreen-application-basics' },
  { src: '/images/products/velvet-bloom-eau-de-parfum-01.webp', label: 'Velvet Bloom', to: '/product/velvet-bloom-eau-de-parfum' },
  { src: '/images/campaign/cleanser-edit.webp', label: 'A cleaner start', to: '/category/face-wash' },
];

export const HomePage = () => {
  usePageMeta({
    title: 'Glowvia Skin — Free eCommerce Website Template & Skincare Demo',
    description:
      'Explore a free premium eCommerce website template built with React and TypeScript. A complete skincare storefront with 44 products, customer and admin dashboards, cart, checkout and dark mode. Download the MIT-licensed source from GitHub.',
    image: '/og-glowvia-skincare-template.jpg',
    path: '/',
    keywords:
      'free ecommerce website, free ecommerce website template, react ecommerce template, typescript ecommerce, premium skincare storefront, free admin dashboard, download ecommerce frontend, github pages ecommerce',
  });

  const products = useCatalogStore((state) => state.products);
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const guides = useCatalogStore((state) => state.guides);
  const collections = useCatalogStore((state) => state.collections);
  const banners = useCatalogStore((state) => state.banners).filter((banner) => banner.active !== false);
  const reduced = useReduced();
  const [activeGuideIndex, setActiveGuideIndex] = useState(0);

  const hero = banners.find((banner) => banner.id === 'hero-quiet-balance');
  const barrier = banners.find((banner) => banner.id === 'barrier-ritual');
  const botanica = banners.find((banner) => banner.id === 'botanical-index');
  const monsoon = banners.find((banner) => banner.id === 'monsoon-reset');
  const gifting = banners.find((banner) => banner.id === 'gifting-edit');
  const nocturne = banners.find((banner) => banner.id === 'nocturne-evening');
  const featuredProduct = products.find((product) => product.slug === 'barrier-restore-ceramide-cream');
  const bestsellers = products.filter((product) => product.bestseller).slice(0, 4);
  const newArrivals = [...products].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 4);
  const featuredCollection = collections.find((collection) => collection.slug === 'the-barrier-ritual');
  const collectionProducts = featuredCollection
    ? featuredCollection.productSlugs.slice(0, 3).map((slug) => products.find((product) => product.slug === slug)).filter(Boolean)
    : [];
  const editorialGuides = guides.slice(0, 5);
  const activeGuide = editorialGuides[activeGuideIndex] ?? editorialGuides[0];

  return (
    <div className="home">
      {hero && (
        <section className="hero">
          <div className="hero__grid">
            <div className="hero__copy">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="hero__eyebrow">
                  <span className="hero__index">01</span>
                  <span className="eyebrow">{hero.eyebrow}</span>
                </div>
                <h1 className="hero__title">
                  Skin, held in <em>quiet balance.</em>
                </h1>
                <div className="hero__intro">
                  <p>{hero.body}</p>
                  <div className="hero__ctas">
                    <Link to={hero.primaryCta.href} className="btn btn--solid">
                      {hero.primaryCta.label} <ArrowRight size={15} />
                    </Link>
                    <Link to={hero.secondaryCta?.href ?? '/collections'} className="btn btn--ghost">
                      {hero.secondaryCta?.label ?? 'Explore'}
                    </Link>
                  </div>
                </div>
                <div className="hero__meta">
                  <span><strong>44</strong> formulas</span>
                  <span><strong>06</strong> houses</span>
                  <span><strong>PK</strong> nationwide</span>
                  <span className="hero__meta-note">Made for real mornings, not shelf displays.</span>
                </div>
              </motion.div>
            </div>
            <motion.div
              className="hero__media"
              initial={reduced ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <SmartImage src={hero.image} alt={hero.imageAlt} priority containerClassName="hero__image" />
              <span className="hero__vertical">GLOWVIA / SKIN STUDIES / ISLAMABAD</span>
              <Link to="/product/barrier-restore-ceramide-cream" className="hero__product-tag">
                <span className="hero__product-tag-label">Formula No. 01</span>
                <strong>{featuredProduct?.name ?? 'Barrier Restore Ceramide Cream'}</strong>
                <span>{featuredProduct ? formatPrice(featuredProduct.price) : 'Rs. 6,200'} <ArrowRight size={13} /></span>
              </Link>
              <div className="hero__image-caption">
                <span>Barrier study</span>
                <span>Soft light / travertine / sage</span>
              </div>
            </motion.div>
          </div>
          <div className="hero__scroll">
            <span className="hero__scroll-line" />
            <span>Scroll to read the catalogue</span>
          </div>
        </section>
      )}

      <section className="category-index section">
        <div className="container">
          <SectionHeading
            index="02"
            eyebrow="The catalogue"
            title={<>Five studies in <em>everyday skin.</em></>}
            description="A small, deliberate range. Choose by texture, concern or the kind of morning you are having."
            action={{ label: 'Shop all 44 formulas', to: '/shop' }}
          />
          <div className="category-grid">
            {categories.map((category, index) => {
              const count = products.filter((product) => product.category === category.slug).length;
              return (
                <motion.div
                  key={category.slug}
                  className={`category-tile category-tile--${index === 0 ? 'large' : 'small'}`}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link to={`/category/${category.slug}`}>
                    <SmartImage src={category.image} alt={category.imageAlt} aspect={index === 0 ? '4 / 5' : '1 / 1'} />
                    <span className="category-tile__index">{category.index}</span>
                    <div className="category-tile__content">
                      <div>
                        <h3>{category.name}</h3>
                        <p>{category.tagline}</p>
                      </div>
                      <span className="category-tile__count">{count} formulas <ArrowRight size={14} /></span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--bestsellers">
        <div className="container">
          <SectionHeading
            index="03"
            eyebrow="Quietly repeated"
            title={<>The ones that <em>come back.</em></>}
            description="Bestsellers in this demonstration catalogue, chosen by the people who have been using them longest."
            action={{ label: 'All bestsellers', to: '/best-sellers' }}
          />
          <ProductGrid products={bestsellers} />
        </div>
      </section>

      {barrier && (
        <div className="container section section--flush-top">
          <CampaignBanner banner={barrier} size="wide" />
        </div>
      )}

      <section className="section">
        <div className="container">
          <SectionHeading
            index="04"
            eyebrow="Just arrived"
            title={<>New to the <em>shelf.</em></>}
            description="Recent additions across the houses — a rice ferment, a blue tansy cooling mask, a saffron extrait."
            action={{ label: 'Shop new arrivals', to: '/new-arrivals' }}
          />
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      <section className="houses section">
        <div className="container">
          <SectionHeading
            index="05"
            eyebrow="The six houses"
            title={<>One brand. Six <em>studies.</em></>}
            description="Not a marketplace: six internal houses, each with a clear formulation point of view. Explore the range behind the shelf."
            action={{ label: 'Enter the houses', to: '/brands' }}
          />
        </div>
        <div className="houses__rail" role="list">
          {brands.map((brand) => (
            <article className="house-card" key={brand.slug} role="listitem">
              <Link to={`/brands/${brand.slug}`}>
                <div className="house-card__image">
                  <SmartImage src={brand.image} alt={brand.imageAlt} aspect="4 / 5" />
                  <span className="house-card__number">{brand.number}</span>
                </div>
                <div className="house-card__body">
                  <p className="eyebrow">{brand.label}</p>
                  <h3>{brand.name}</h3>
                  <p>{brand.tagline}</p>
                  <span className="text-link">Explore the house <ArrowRight size={13} /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {featuredCollection && (
        <section className="ritual section">
          <div className="container ritual__grid">
            <div className="ritual__media">
              <SmartImage src={featuredCollection.image} alt="The Barrier Ritual campaign imagery" aspect="4 / 5" />
              <span className="ritual__stamp">The Barrier Ritual · 01</span>
            </div>
            <div className="ritual__copy">
              <p className="eyebrow">The featured collection · {featuredCollection.index}</p>
              <h2>Three steps. <em>Nothing extra.</em></h2>
              <p className="ritual__intro">{featuredCollection.editorial}</p>
              <ol className="ritual__steps">
                <li>
                  <span>01</span>
                  <div><strong>Cleanse gently</strong><p>An amino-acid gel that removes the day without the squeak.</p></div>
                </li>
                <li>
                  <span>02</span>
                  <div><strong>Add water</strong><p>A multi-weight hyaluronic serum on slightly damp skin.</p></div>
                </li>
                <li>
                  <span>03</span>
                  <div><strong>Seal the barrier</strong><p>Ceramides, squalane and oat pressed in, morning and night.</p></div>
                </li>
              </ol>
              <div className="ritual__products">
                {collectionProducts.map((product) =>
                  product ? (
                    <Link key={product.id} to={`/product/${product.slug}`}>
                      <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                      <span>{product.name.replace('Glowvia ', '')}</span>
                      <em>{formatPrice(product.price)}</em>
                    </Link>
                  ) : null,
                )}
              </div>
              <Link to={`/collections/${featuredCollection.slug}`} className="btn btn--solid">
                Shop the ritual <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="studies section" aria-labelledby="studies-title">
        <div className="container">
          <header className="studies__header">
            <div className="studies__heading">
              <div className="studies__kicker">
                <span className="studies__folio">06</span>
                <span className="eyebrow">Skin Studies</span>
                <span className="studies__rule" aria-hidden="true" />
              </div>
              <h2 id="studies-title" className="studies__title">
                A library for <em>reading your skin.</em>
              </h2>
            </div>
            <div className="studies__header-aside">
              <p>
                Short, practical guides on ingredients, routine order, climate and the habits that make a shelf useful. Written for real skin — no medical claims, no miracle promises.
              </p>
              <div className="studies__header-meta">
                <span><BookOpen size={13} aria-hidden="true" /> {guides.length} studies</span>
                <span><Clock3 size={13} aria-hidden="true" /> 4–9 min reads</span>
                <span>Six topics</span>
              </div>
              <Link to="/skincare-guides" className="btn btn--outline">
                Browse the full library <ArrowRight size={14} />
              </Link>
            </div>
          </header>

          {activeGuide && (
            <div className="studies__room">
              <div className="studies__index">
                <div className="studies__index-head">
                  <span className="eyebrow">The reading room</span>
                  <span>Five selected studies</span>
                </div>
                <ol>
                  {editorialGuides.map((guide, index) => (
                    <li key={guide.slug}>
                      <Link
                        to={`/skincare-guides/${guide.slug}`}
                        className={`studies__index-link ${index === activeGuideIndex ? 'is-active' : ''}`.trim()}
                        onMouseEnter={() => setActiveGuideIndex(index)}
                        onFocus={() => setActiveGuideIndex(index)}
                        aria-current={index === activeGuideIndex ? 'true' : undefined}
                      >
                        <span className="studies__index-number">{String(index + 1).padStart(2, '0')}</span>
                        <span className="studies__index-body">
                          <em>{guide.topic}</em>
                          <strong>{guide.title}</strong>
                        </span>
                        <span className="studies__index-read">{guide.readTime} min</span>
                        <MoveUpRight size={14} className="studies__index-arrow" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ol>
                <div className="studies__series">
                  <span className="eyebrow">Ongoing series</span>
                  <div className="studies__topics">
                    {['Foundations', 'Routines', 'Ingredients', 'Technique', 'Barrier', 'Climate'].map((topic) => (
                      <span key={topic}>{topic}</span>
                    ))}
                  </div>
                </div>
                <figure className="studies__note">
                  <span className="studies__note-mark" aria-hidden="true">“</span>
                  <blockquote>
                    Skin is not a problem to solve. It is a living surface that changes with weather, sleep and time.
                  </blockquote>
                  <figcaption>
                    <span>The studio · A note on reading</span>
                    <Link to="/about" className="text-link">About Glowvia</Link>
                  </figcaption>
                </figure>
              </div>

              <div className="studies__preview">
                <div className="studies__visual">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.div
                      key={activeGuide.slug}
                      className="studies__visual-frame"
                      initial={reduced ? false : { opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <SmartImage src={activeGuide.image} alt={activeGuide.imageAlt} containerClassName="studies__visual-img" />
                    </motion.div>
                  </AnimatePresence>
                  <span className="studies__visual-label">Study {String(activeGuideIndex + 1).padStart(2, '0')} / {String(guides.length).padStart(2, '0')}</span>
                  <span className="studies__visual-topic">{activeGuide.topic}</span>
                </div>
                <div className="studies__preview-copy">
                  <div className="studies__preview-meta">
                    <span>{activeGuide.topic}</span>
                    <span>{activeGuide.readTime} min read</span>
                    <span>Glowvia Skin Studio</span>
                  </div>
                  <h3>{activeGuide.title}</h3>
                  <p>{activeGuide.intro}</p>
                  <div className="studies__preview-actions">
                    <Link to={`/skincare-guides/${activeGuide.slug}`} className="btn btn--solid">
                      Read the study <ArrowRight size={15} />
                    </Link>
                    <Link to="/skincare-guides" className="text-link">All 21 studies</Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {botanica && (
        <section className="botanical">
          <div className="botanical__media">
            <SmartImage src={botanica.image} alt={botanica.imageAlt} aspect="4 / 3" />
          </div>
          <div className="botanical__copy">
            <p className="eyebrow">The botanical index</p>
            <h2>Read the <em>ingredients.</em></h2>
            <p>Not a secret formula. A short, legible list of what each ingredient is there to do — and what it cannot promise.</p>
            <div className="botanical__list">
              {[
                ['01', 'Ceramide NP', 'A skin-identical lipid used to support a comfortable barrier.'],
                ['02', 'Squalane', 'A lightweight emollient that softens without a greasy finish.'],
                ['03', 'Bakuchiol', 'A plant-derived alternative used in gentle evening formulas.'],
                ['04', 'Oat lipids', 'Colloidal oat and oat kernel flour for a milky, calming texture.'],
              ].map(([number, name, note]) => (
                <div className="botanical__row" key={name}>
                  <span>{number}</span>
                  <strong>{name}</strong>
                  <p>{note}</p>
                </div>
              ))}
            </div>
            <Link to="/skincare-guides/decoding-ingredient-labels" className="btn btn--light">
              Read the ingredient guide <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      )}

      <section className="campaign-duo section">
        <div className="container campaign-duo__grid">
          {monsoon && <CampaignBanner banner={{ ...monsoon, align: 'left' }} size="compact" />}
          {gifting && <CampaignBanner banner={{ ...gifting, align: 'left' }} size="compact" />}
        </div>
      </section>

      {nocturne && (
        <section className="fragrance-strip">
          <div className="container fragrance-strip__inner">
            <div>
              <p className="eyebrow">Nocturne Maison</p>
              <h2>A fragrance wardrobe for the hours after <em>sundown.</em></h2>
              <p>Rose, oud, saffron and soft musk. Ten compositions designed to sit close in the heat and linger on fabric.</p>
              <Link to="/brands/nocturne-maison" className="btn btn--light">Enter Nocturne <ArrowRight size={15} /></Link>
            </div>
            <div className="fragrance-strip__image">
              <SmartImage src={nocturne.image} alt={nocturne.imageAlt} aspect="4 / 3" />
              <div className="fragrance-strip__notes">
                <span>Top</span><p>Bergamot · saffron · rose water</p>
                <span>Heart</span><p>Oud · rose absolute · incense</p>
                <span>Base</span><p>Amber · musk · patchouli</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="testimonials section">
        <div className="container">
          <SectionHeading
            index="07"
            eyebrow="Sample customer notes"
            title={<>What people <em>tell us.</em></>}
            description="These are clearly labelled sample notes created for the demonstration — not verified reviews or real customer testimonials."
          />
          <div className="testimonials__grid">
            {testimonials.map((testimonial, index) => (
              <figure className={`testimonial testimonial--${index}`} key={testimonial.id}>
                <span className="testimonial__mark" aria-hidden="true">“</span>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <span>{testimonial.name}</span>
                  <span>{testimonial.city}</span>
                  <em>{testimonial.product}</em>
                </figcaption>
                <span className="testimonial__demo">Sample content — demo</span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter-panel">
        <div className="container newsletter-panel__inner">
          <div>
            <p className="eyebrow">A note, once a month</p>
            <h2>Skin, considered. <em>No noise.</em></h2>
            <p>A short letter on new formulas, seasonal adjustments and one ingredient worth understanding — written by the studio, not a marketing team.</p>
          </div>
          <div>
            <NewsletterForm />
            <div className="newsletter-panel__meta">
              <span><Sparkles size={14} /> Demo signup only</span>
              <span><Leaf size={14} /> No spam, no data sale</span>
            </div>
          </div>
        </div>
      </section>

      <section className="social-strip section">
        <div className="container">
          <div className="social-strip__head">
            <div>
              <p className="eyebrow">In the wild · @glowvia.example</p>
              <h2>Small rituals, <em>shared.</em></h2>
            </div>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="text-link">
              Instagram (demo) <MoveUpRight size={14} />
            </a>
          </div>
          <div className="social-grid">
            {socialTiles.map((tile, index) => (
              <Link key={tile.src} to={tile.to} className={`social-tile social-tile--${index}`}>
                <SmartImage src={tile.src} alt={tile.label} aspect="1 / 1" />
                <span>{tile.label}</span>
                <MoveUpRight size={15} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
