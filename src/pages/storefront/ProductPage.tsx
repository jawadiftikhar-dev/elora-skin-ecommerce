import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Copy,
  Heart,
  Info,
  RefreshCcw,
  ShoppingBag,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { useAccountStore } from '../../stores/useAccountStore';
import { usePageMeta, useStructuredData } from '../../hooks/usePageMeta';
import { SITE_URL } from '../../config/site';
import { formatDate, formatPrice } from '../../utils/format';
import { SmartImage } from '../../components/ui/SmartImage';
import { Badge, Price, QuantityStepper, Stars } from '../../components/ui/ProductBits';
import { Breadcrumbs, RuleList, SectionHeading } from '../../components/ui/Editorial';
import { Modal } from '../../components/ui/Overlay';
import { ProductGrid } from '../../components/products/ProductCard';

export const ProductPage = () => {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const products = useCatalogStore((state) => state.products);
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const product = products.find((entry) => entry.slug === slug);
  const reviews = useAccountStore((state) => state.reviews);
  const session = useAccountStore((state) => state.session);
  const cart = useShopStore((state) => state.cart);
  const addToCart = useShopStore((state) => state.addToCart);
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const compare = useShopStore((state) => state.compare);
  const toggleCompare = useShopStore((state) => state.toggleCompare);
  const recentlyViewed = useShopStore((state) => state.recentlyViewed);
  const addRecentlyViewed = useShopStore((state) => state.addRecentlyViewed);
  const addToast = useUIStore((state) => state.addToast);
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightbox, setLightbox] = useState(false);

  usePageMeta({
    title: product ? product.seo.title : 'Product not found | Glowvia Skin',
    description: product?.seo.description ?? 'This product could not be found.',
    image: product?.gallery[0]?.src,
    type: 'product',
    path: `/product/${slug}`,
  });

  const structuredData = useMemo(
    () =>
      product
        ? {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: product.gallery.map((image) => `${SITE_URL}${image.src}`),
            description: product.description.join(' '),
            sku: product.sku,
            brand: { '@type': 'Brand', name: 'Glowvia Skin' },
            category: categories.find((entry) => entry.slug === product.category)?.name,
            offers: {
              '@type': 'Offer',
              url: `${SITE_URL}/product/${product.slug}`,
              priceCurrency: 'PKR',
              price: product.price,
              availability: product.inventory > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              priceValidUntil: '2026-12-31',
            },
          }
        : null,
    [product, categories],
  );
  useStructuredData(structuredData);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setImageIndex(0);
      setQuantity(1);
      setLightbox(false);
    }
  }, [product?.id, addRecentlyViewed, product]);

  if (!product) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h1>Formula not found</h1>
          <p>This product may have been removed or renamed in the demonstration admin.</p>
          <Link to="/shop" className="btn btn--solid">Shop the catalogue <ArrowRight size={15} /></Link>
        </div>
      </div>
    );
  }

  const category = categories.find((entry) => entry.slug === product.category);
  const house = brands.find((entry) => entry.slug === product.brandSlug);
  const isPerfume = product.category === 'perfumes';
  const saved = wishlist.includes(product.id);
  const inCompare = compare.includes(product.id);
  const inCart = cart.find((item) => item.productId === product.id);
  const soldOut = product.inventory <= 0;
  const productReviews = reviews.filter((review) => review.productId === product.id && review.status === 'published');
  const related = product.relatedProducts
    .map((relatedSlug) => products.find((entry) => entry.slug === relatedSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .slice(0, 4);
  const recent = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((entry) => entry.id === id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .slice(0, 4);

  const add = (redirect = false) => {
    if (soldOut) return;
    addToCart(product.id, quantity);
    addToast({
      tone: 'success',
      title: redirect ? 'Taking you to checkout' : 'Added to your bag',
      description: `${quantity} × ${product.name} · ${formatPrice(product.price * quantity)}`,
    });
    if (redirect) navigate('/checkout');
  };

  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      addToast({ tone: 'success', title: 'Link copied', description: 'The product link is ready to share.' });
    } catch {
      addToast({ tone: 'info', title: 'Copy this link', description: url });
    }
  };

  return (
    <div className="product-page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Shop', to: '/shop' }, { label: category?.name ?? 'Category', to: `/category/${product.category}` }, { label: product.name }]} />
      </div>

      <div className="container product-hero">
        <div className="product-gallery">
          <div className="product-gallery__thumbs" role="group" aria-label="Product images">
            {product.gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={index === imageIndex ? 'is-active' : ''}
                onClick={() => setImageIndex(index)}
                aria-label={`View ${image.label}`}
                aria-pressed={index === imageIndex}
              >
                <SmartImage src={image.src} alt="" aspect="1 / 1" />
              </button>
            ))}
          </div>
          <div>
            <div className="product-gallery__badges">
              {product.newArrival && <Badge tone="sage">New formula</Badge>}
              {product.bestseller && <Badge tone="sand">Bestseller</Badge>}
              {product.inventory > 0 && product.inventory < 15 && <Badge tone="blush">Low stock</Badge>}
            </div>
            <button
              type="button"
              className="product-gallery__main"
              onClick={() => setLightbox(true)}
              aria-label="Open product image in a larger view"
            >
              <SmartImage
                src={product.gallery[imageIndex]?.src ?? product.gallery[0].src}
                alt={product.gallery[imageIndex]?.alt ?? product.name}
                aspect="4 / 5"
                priority
              />
              <span className="product-gallery__zoom"><ZoomIn size={13} /> Zoom</span>
            </button>
          </div>
        </div>

        <div className="product-detail">
          <div className="product-detail__eyebrow">
            <Link to={`/brands/${house?.slug ?? ''}`} className="eyebrow">{house?.name ?? 'Glowvia'} · {house?.number}</Link>
            <button type="button" onClick={share} className="text-link" style={{ fontSize: '0.55rem' }}>
              <Copy size={12} /> Share
            </button>
          </div>
          <h1>{product.name}</h1>
          <p className="product-detail__subtitle">{product.subtitle}</p>
          <div className="product-detail__rating">
            <Stars rating={product.rating} count={product.reviewCount} size={14} />
            <a href="#reviews" className="text-link">Read sample reviews</a>
            {soldOut ? <Badge tone="neutral">Sold out</Badge> : <Badge tone="sage">In stock</Badge>}
          </div>

          <div className="product-detail__price-row">
            <Price price={product.price} compareAt={product.compareAtPrice} className="price--large" />
            {product.compareAtPrice ? (
              <Badge tone="danger">Save {formatPrice(product.compareAtPrice - product.price)}</Badge>
            ) : null}
            <span className="product-detail__tax">Inclusive of all applicable taxes · PKR</span>
          </div>

          <div className="product-detail__desc">
            {product.description.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
          </div>

          <div className="product-detail__meta-chips">
            {product.skinTypes.map((type) => (
              <span key={type} className="ingredient-tag">{type === 'all' ? 'All skin types' : type}</span>
            ))}
            <span className="ingredient-tag">{product.texture}</span>
          </div>

          <div className="product-option-group">
            <div className="product-option-group__label">
              <span>Size</span>
              <strong>{product.size}</strong>
            </div>
            <div className="product-detail__meta-chips">
              <span className="ingredient-tag" style={{ borderColor: 'var(--ink)' }}>{product.size} — selected</span>
            </div>
          </div>

          <div className="product-actions">
            <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(1, Math.min(20, product.inventory))} />
            <button type="button" className="btn btn--solid" onClick={() => add(false)} disabled={soldOut}>
              <ShoppingBag size={16} /> {soldOut ? 'Sold out' : inCart ? 'Add another' : 'Add to bag'} <span>{formatPrice(product.price * quantity)}</span>
            </button>
            <button type="button" className="btn btn--outline" onClick={() => add(true)} disabled={soldOut}>
              Buy now
            </button>
          </div>

          <div className="product-secondary-actions">
            <button
              type="button"
              className={saved ? 'is-active' : ''}
              onClick={() => {
                const added = toggleWishlist(product.id);
                addToast({ tone: added ? 'success' : 'info', title: added ? 'Saved to your wishlist' : 'Removed from wishlist', description: product.name });
              }}
              aria-pressed={saved}
            >
              <Heart size={14} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Add to wishlist'}
            </button>
            <button
              type="button"
              className={inCompare ? 'is-active' : ''}
              onClick={() => {
                const result = toggleCompare(product.id);
                addToast({ tone: result.ok ? 'success' : 'error', title: result.message });
              }}
              aria-pressed={inCompare}
            >
              <RefreshCcw size={14} /> Compare
            </button>
            <Link to={`/contact?product=${product.slug}`} className="text-link">Ask the studio</Link>
          </div>

          <div className="product-shipping-note">
            <div className="product-shipping-note__row">
              <Truck size={16} />
              <p><strong>Delivery across Pakistan.</strong> Estimated 3–5 working days with standard delivery; 1–2 working days express in major cities. Complimentary above {formatPrice(15000)}.</p>
            </div>
            <div className="product-shipping-note__row">
              <RefreshCcw size={16} />
              <p><strong>14-day unopened returns.</strong> Hygiene-restricted once opened. See the return policy for the demonstration terms.</p>
            </div>
            <div className="product-shipping-note__row">
              <Info size={16} />
              <p>Carrier tracking, deliveries and payments require backend/provider integrations; this storefront is a demonstration.</p>
            </div>
          </div>

          <div className="product-specs">
            <dl className="product-spec"><dt>SKU</dt><dd>{product.sku}</dd></dl>
            <dl className="product-spec"><dt>Category</dt><dd>{category?.name}</dd></dl>
            <dl className="product-spec"><dt>House</dt><dd>{house?.name}</dd></dl>
            <dl className="product-spec"><dt>Size</dt><dd>{product.size}</dd></dl>
            <dl className="product-spec"><dt>Texture</dt><dd>{product.texture}</dd></dl>
            <dl className="product-spec"><dt>Skin types</dt><dd>{product.skinTypes.includes('all') ? 'All' : product.skinTypes.join(', ')}</dd></dl>
          </div>

          <p className="product-detail__disclaimer">
            Product descriptions, ingredient listings and specifications are proposed catalogue content created for this demonstration. They require brand, formulation and regulatory approval before publication and are not medical advice.
          </p>
        </div>
      </div>

      <div className="container product-content">
        <div className="product-content__aside">
          <p className="eyebrow">The formula, in detail</p>
          <h2>{isPerfume ? 'A composition to wear, not a skin treatment.' : 'What is inside, and how to use it.'}</h2>
          <p>{isPerfume ? 'Spray on pulse points and fabric. Store away from heat and direct light. Patch test if you have known fragrance sensitivities.' : 'Introduce one new formula at a time. If your skin is reactive, patch test on the inner forearm for two days first. Stop if irritation is significant.'}</p>
        </div>
        <div className="product-content__blocks">
          <section className="product-block">
            <h3>Key benefits</h3>
            <RuleList items={product.benefits} />
          </section>
          {isPerfume && product.notes ? (
            <section className="product-block">
              <h3>Fragrance notes</h3>
              <div className="ingredient-tags">
                {product.notes.map((note) => <span key={note} className="ingredient-tag">{note}</span>)}
              </div>
            </section>
          ) : null}
          <section className="product-block">
            <h3>{isPerfume ? 'Composition' : 'Key ingredients'}</h3>
            <div className="ingredient-tags">
              {product.ingredients.map((ingredient) => <span key={ingredient} className="ingredient-tag">{ingredient}</span>)}
            </div>
            <p style={{ fontSize: '0.62rem', color: 'var(--ink-3)', marginTop: '0.7rem' }}>
              Proposed key-ingredient listing for demonstration. Not a complete INCI declaration; formulation and regulatory review required.
            </p>
          </section>
          <section className="product-block">
            <h3>How to use</h3>
            <p>{product.howToUse}</p>
          </section>
          <section className="product-block">
            <h3>Skin-type suitability</h3>
            <p>{product.skinTypes.includes('all') ? 'Designed to suit most skin types. Patch test if you have known sensitivities.' : `Suggested for ${product.skinTypes.join(', ')} skin. This is cosmetic guidance, not a clinical suitability claim.`}</p>
          </section>
          <section className="product-block">
            <h3>Delivery & returns</h3>
            <p>Standard delivery is estimated at 3–5 working days; express delivery at 1–2 working days in major cities. Orders over {formatPrice(15000)} receive complimentary standard delivery. Unopened products can be returned within 14 days; opened skincare and fragrance cannot be returned for hygiene reasons unless the item arrived damaged or incorrect.</p>
          </section>
        </div>
      </div>

      <section className="container product-reviews" id="reviews">
        <SectionHeading
          index="—"
          eyebrow="Sample customer reviews"
          title={<>What the shelf <em>says.</em></>}
          description="All ratings, review counts and review text below are seeded demonstration content. They are not verified purchases or real customer testimonials."
        />
        <div className="reviews-layout">
          <div className="reviews-summary">
            <div className="reviews-summary__score">{product.rating.toFixed(1)}</div>
            <Stars rating={product.rating} showValue={false} size={16} />
            <p className="reviews-summary__meta">{product.reviewCount} sample ratings · demonstration only</p>
            <div className="reviews-bars">
              {[5, 4, 3, 2, 1].map((star) => {
                const percentage = star === Math.round(product.rating) ? 62 : star === 4 ? 24 : star === 3 ? 9 : star === 2 ? 3 : 2;
                return (
                  <div className="reviews-bar" key={star}>
                    <span>{star}★</span>
                    <div><span style={{ width: `${percentage}%` }} /></div>
                    <span>{percentage}%</span>
                  </div>
                );
              })}
            </div>
            {session ? (
              <p style={{ fontSize: '0.62rem', color: 'var(--ink-3)', marginTop: '1rem', lineHeight: 1.5 }}>
                Reviews can be submitted from delivered orders in your account.
              </p>
            ) : (
              <Link to="/login" className="text-link" style={{ marginTop: '1rem', fontSize: '0.55rem' }}>Sign in to write a review</Link>
            )}
          </div>
          <div className="reviews-list">
            <p className="reviews-note">Demonstration reviews are intentionally labelled. In production, reviews should be tied to verified purchases and moderated under a published policy.</p>
            {productReviews.length > 0 ? (
              productReviews.map((review) => (
                <article className="review-card" key={review.id}>
                  <div className="review-card__head">
                    <div>
                      <p className="review-card__name">{review.customerName}</p>
                      <p className="review-card__date">{formatDate(review.createdAt)}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Stars rating={review.rating} showValue={false} size={12} />
                      <span className="review-card__demo">Demo review</span>
                    </div>
                  </div>
                  <h4>{review.title}</h4>
                  <p>{review.body}</p>
                </article>
              ))
            ) : (
              <div className="empty-state empty-state--compact">
                <h3>No sample reviews yet.</h3>
                <p>This formula does not have seeded review content. Product-level ratings remain demonstration data.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container section">
          <SectionHeading index="—" eyebrow="Pair with" title={<>Considered <em>companions.</em></>} action={{ label: 'Shop all', to: '/shop' }} />
          <ProductGrid products={related} />
        </section>
      )}

      {recent.length > 0 && (
        <section className="container section section--flush-top">
          <SectionHeading index="—" eyebrow="Recently viewed" title={<>Back to the <em>shelf.</em></>} action={{ label: 'View history', to: '/recently-viewed' }} />
          <ProductGrid products={recent} />
        </section>
      )}

      <Modal open={lightbox} onClose={() => setLightbox(false)} title={product.name} eyebrow={`${house?.name ?? 'Glowvia'} · Image detail`} size="xl">
        <div style={{ display: 'grid', gap: '0.7rem' }}>
          <SmartImage src={product.gallery[imageIndex]?.src ?? product.gallery[0].src} alt={product.gallery[imageIndex]?.alt ?? product.name} aspect="4 / 5" className="lightbox-image" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <span className="eyebrow">{product.gallery[imageIndex]?.label ?? 'Packshot'} · generated visual</span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {product.gallery.map((image, index) => (
                <button key={image.src} type="button" className={`btn btn--small ${index === imageIndex ? 'btn--solid' : 'btn--outline'}`} onClick={() => setImageIndex(index)}>
                  {image.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
