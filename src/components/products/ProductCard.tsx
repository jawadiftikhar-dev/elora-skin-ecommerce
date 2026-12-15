import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Heart, Plus, ShoppingBag } from 'lucide-react';
import type { Product } from '../../types';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { discountPercent, formatPrice } from '../../utils/format';
import { Badge, Price, Stars } from '../ui/ProductBits';
import { SmartImage } from '../ui/SmartImage';
import { useReduced } from '../../hooks/useUI';

export const ProductCard = ({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) => {
  const reduced = useReduced();
  const brands = useCatalogStore((state) => state.brands);
  const categories = useCatalogStore((state) => state.categories);
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const openQuickView = useUIStore((state) => state.openQuickView);
  const addToast = useUIStore((state) => state.addToast);
  const saved = wishlist.includes(product.id);
  const off = discountPercent(product.price, product.compareAtPrice);
  const brand = brands.find((entry) => entry.slug === product.brandSlug);
  const category = categories.find((entry) => entry.slug === product.category);
  const soldOut = product.inventory <= 0;

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    addToast({
      tone: added ? 'success' : 'info',
      title: added ? 'Saved to your wishlist' : 'Removed from wishlist',
      description: product.name,
    });
  };

  const handleAdd = () => {
    if (soldOut) return;
    addToCart(product.id, 1);
    addToast({ tone: 'success', title: 'Added to your bag', description: `${product.name} · ${formatPrice(product.price)}` });
  };

  return (
    <motion.article
      className="product-card"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.045, 0.25), ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="product-card__media">
        <Link to={`/product/${product.slug}`} className="product-card__image-link" aria-label={`View ${product.name}`}>
          <SmartImage
            src={product.gallery[0]?.src ?? ''}
            alt={product.gallery[0]?.alt ?? product.name}
            aspect="4 / 5"
            priority={priority}
            className="product-card__image"
          />
        </Link>
        <div className="product-card__badges">
          {off ? <Badge tone="danger">−{off}%</Badge> : null}
          {product.newArrival && !off ? <Badge tone="sage">New</Badge> : null}
          {product.bestseller && !off ? <Badge tone="sand">Bestseller</Badge> : null}
          {soldOut && <Badge tone="neutral">Sold out</Badge>}
        </div>
        <div className="product-card__tools">
          <button
            type="button"
            className={`product-card__tool ${saved ? 'is-active' : ''}`.trim()}
            onClick={handleWishlist}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="product-card__tool"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={16} />
          </button>
        </div>
        <button type="button" className="product-card__quick-add" onClick={handleAdd} disabled={soldOut}>
          <ShoppingBag size={15} aria-hidden="true" />
          {soldOut ? 'Sold out' : 'Quick add'}
          {!soldOut && <Plus size={14} aria-hidden="true" />}
        </button>
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{brand?.name ?? 'Glowvia'}</span>
          <span aria-hidden="true">/</span>
          <span>{category?.name ?? product.category}</span>
          <span className="product-card__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="product-card__title">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__subtitle">{product.subtitle}</p>
        <div className="product-card__foot">
          <Price price={product.price} compareAt={product.compareAtPrice} />
          <Stars rating={product.rating} count={product.reviewCount} size={12} />
        </div>
      </div>
    </motion.article>
  );
};

export const ProductGrid = ({
  products,
  columns = 4,
  priorityCount = 0,
}: {
  products: Product[];
  columns?: 2 | 3 | 4;
  priorityCount?: number;
}) => (
  <div className={`product-grid product-grid--${columns}`}>
    {products.map((product, index) => (
      <ProductCard key={product.id} product={product} index={index} priority={index < priorityCount} />
    ))}
  </div>
);
