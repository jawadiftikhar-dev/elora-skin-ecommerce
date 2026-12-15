import { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { formatPrice } from '../../utils/format';
import { Modal } from '../ui/Overlay';
import { SmartImage } from '../ui/SmartImage';
import { Badge, Price, QuantityStepper, Stars } from '../ui/ProductBits';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const QuickView = () => {
  const id = useUIStore((state) => state.quickViewId);
  const close = useUIStore((state) => state.closeQuickView);
  const products = useCatalogStore((state) => state.products);
  const brands = useCatalogStore((state) => state.brands);
  const addToCart = useShopStore((state) => state.addToCart);
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToast = useUIStore((state) => state.addToast);
  const product = products.find((entry) => entry.id === id) ?? null;
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);

  if (!product) return null;
  const brand = brands.find((entry) => entry.slug === product.brandSlug);
  const saved = wishlist.includes(product.id);
  const soldOut = product.inventory <= 0;

  return (
    <Modal open={Boolean(id)} onClose={close} title={product.name} eyebrow={`${brand?.name ?? 'Glowvia'} · Quick view`} size="lg">
      <div className="quick-view">
        <div className="quick-view__gallery">
          <SmartImage
            src={product.gallery[imageIndex]?.src ?? product.gallery[0].src}
            alt={product.gallery[imageIndex]?.alt ?? product.name}
            aspect="4 / 5"
          />
          <div className="quick-view__thumbs" role="group" aria-label="Product images">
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
        </div>
        <div className="quick-view__info">
          <div className="quick-view__badges">
            <Badge tone="sand">{product.size}</Badge>
            {product.newArrival && <Badge tone="sage">New</Badge>}
            {soldOut && <Badge tone="neutral">Sold out</Badge>}
          </div>
          <h3>{product.name}</h3>
          <p className="quick-view__subtitle">{product.subtitle}</p>
          <Stars rating={product.rating} count={product.reviewCount} />
          <Price price={product.price} compareAt={product.compareAtPrice} className="price--large" />
          <p className="quick-view__desc">{product.description[0]}</p>
          <dl className="quick-view__meta">
            <div><dt>Texture</dt><dd>{product.texture}</dd></div>
            <div><dt>Skin types</dt><dd>{product.skinTypes.includes('all') ? 'All skin types' : product.skinTypes.join(', ')}</dd></div>
          </dl>
          <div className="quick-view__actions">
            <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(1, Math.min(20, product.inventory))} />
            <button
              type="button"
              className="btn btn--solid"
              disabled={soldOut}
              onClick={() => {
                addToCart(product.id, quantity);
                addToast({ tone: 'success', title: 'Added to your bag', description: `${quantity} × ${product.name}` });
                setQuantity(1);
                close();
              }}
            >
              <ShoppingBag size={15} /> {soldOut ? 'Sold out' : 'Add to bag'} <span>{formatPrice(product.price * quantity)}</span>
            </button>
          </div>
          <div className="quick-view__links">
            <button
              type="button"
              className={`text-link ${saved ? 'is-active' : ''}`.trim()}
              onClick={() => {
                const added = toggleWishlist(product.id);
                addToast({ tone: added ? 'success' : 'info', title: added ? 'Saved to wishlist' : 'Removed from wishlist' });
              }}
            >
              <Heart size={14} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save for later'}
            </button>
            <Link to={`/product/${product.slug}`} className="text-link" onClick={close}>
              Full details <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
};
