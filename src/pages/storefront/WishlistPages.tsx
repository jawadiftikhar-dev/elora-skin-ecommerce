import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { ProductGrid } from '../../components/products/ProductCard';
import { Breadcrumbs, EmptyState } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { formatPrice } from '../../utils/format';
import { Badge } from '../../components/ui/ProductBits';

export const WishlistPage = () => {
  usePageMeta({ title: 'Wishlist | Glowvia Skin', description: 'Your saved Glowvia Skin formulas, kept in this browser for the demonstration.', path: '/wishlist' });
  const products = useCatalogStore((state) => state.products);
  const wishlist = useShopStore((state) => state.wishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const removeFromWishlist = useShopStore((state) => state.removeFromWishlist);
  const addToast = useUIStore((state) => state.addToast);
  const saved = wishlist.map((id) => products.find((product) => product.id === id)).filter((product): product is NonNullable<typeof product> => Boolean(product));

  const addAll = () => {
    saved.forEach((product) => addToCart(product.id, 1));
    addToast({ tone: 'success', title: 'Wishlist added to bag', description: `${saved.length} formulas added. Stock and quantities can be edited in the bag.` });
  };

  return (
    <div className="section page-shell">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Wishlist' }]} />
        <div className="page-title-row" style={{ marginTop: '1rem' }}>
          <div>
            <p className="eyebrow">Saved for later</p>
            <h1>Your wishlist</h1>
          </div>
          <p className="page-title-row__meta">
            {saved.length > 0 ? `${saved.length} saved formulas. Saved items live in this browser only and are not tied to a production account.` : 'Nothing saved yet. Keep a formula here while you decide.'}
          </p>
        </div>

        {saved.length === 0 ? (
          <EmptyState
            icon={<Heart size={27} />}
            title="The wishlist is empty."
            description="Tap the heart on any product to keep it here. You can compare formulas or move saved items to your bag later."
            action={{ label: 'Find something considered', to: '/shop' }}
          />
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <p className="eyebrow" style={{ alignSelf: 'center' }}>Saved in this browser · demonstration</p>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn--outline btn--small" onClick={() => saved.forEach((product) => removeFromWishlist(product.id))}>Clear wishlist</button>
                <button type="button" className="btn btn--solid btn--small" onClick={addAll}><ShoppingBag size={14} /> Add all to bag</button>
              </div>
            </div>
            <ProductGrid products={saved} />
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
              <Link to="/shop" className="btn btn--outline">Continue browsing <ArrowRight size={15} /></Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const ComparePage = () => {
  usePageMeta({ title: 'Compare Products | Glowvia Skin', description: 'Compare up to four Glowvia Skin formulas side by side by price, house, texture, skin type and availability.', path: '/compare' });
  const products = useCatalogStore((state) => state.products);
  const brands = useCatalogStore((state) => state.brands);
  const compare = useShopStore((state) => state.compare);
  const removeFromCompare = useShopStore((state) => state.removeFromCompare);
  const clearCompare = useShopStore((state) => state.clearCompare);
  const addToCart = useShopStore((state) => state.addToCart);
  const addToast = useUIStore((state) => state.addToast);
  const selected = compare.map((id) => products.find((product) => product.id === id)).filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div className="section page-shell">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Compare' }]} />
        <div className="page-title-row" style={{ marginTop: '1rem' }}>
          <div>
            <p className="eyebrow">Side by side</p>
            <h1>Compare formulas</h1>
          </div>
          <p className="page-title-row__meta">Up to four formulas. Comparison is stored in this browser. Add products from any product page or quick view.</p>
        </div>

        {selected.length === 0 ? (
          <EmptyState
            icon={<Badge tone="sage">Compare</Badge>}
            title="No formulas to compare yet."
            description="Open any product and choose Compare, or add a formula from the catalogue."
            action={{ label: 'Browse the catalogue', to: '/shop' }}
          />
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <p className="eyebrow" style={{ alignSelf: 'center' }}>{selected.length} of 4 formulas</p>
              <button type="button" className="btn btn--outline btn--small" onClick={clearCompare}>Clear comparison</button>
            </div>
            <div className="compare-table-wrap">
              <table className="compare-table">
                <caption className="sr-only">Comparison of selected Glowvia Skin products</caption>
                <tbody>
                  <tr>
                    <th scope="row">Formula</th>
                    {selected.map((product) => (
                      <td key={product.id}>
                        <div className="compare-product">
                          <SmartImage src={product.gallery[0].src} alt={product.name} aspect="4 / 5" />
                          <h3><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
                          <p>{product.subtitle}</p>
                          <button type="button" className="text-link" style={{ fontSize: '0.55rem' }} onClick={() => { removeFromCompare(product.id); addToast({ tone: 'info', title: 'Removed from comparison' }); }}>Remove</button>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Price</th>
                    {selected.map((product) => <td key={product.id}><strong>{formatPrice(product.price)}</strong>{product.compareAtPrice && <span style={{ color: 'var(--ink-3)', fontSize: '0.65rem', display: 'block' }}>was {formatPrice(product.compareAtPrice)}</span>}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">House</th>
                    {selected.map((product) => <td key={product.id}>{brands.find((brand) => brand.slug === product.brandSlug)?.name ?? 'Glowvia'}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Texture</th>
                    {selected.map((product) => <td key={product.id}>{product.texture}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Skin types</th>
                    {selected.map((product) => <td key={product.id}>{product.skinTypes.includes('all') ? 'All skin types' : product.skinTypes.join(', ')}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Size</th>
                    {selected.map((product) => <td key={product.id}>{product.size}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Key benefit</th>
                    {selected.map((product) => <td key={product.id}>{product.benefits[0]}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Availability</th>
                    {selected.map((product) => <td key={product.id}>{product.inventory > 0 ? <Badge tone="sage">In stock</Badge> : <Badge tone="neutral">Sold out</Badge>}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Action</th>
                    {selected.map((product) => (
                      <td key={product.id}>
                        <button type="button" className="btn btn--solid btn--small" disabled={product.inventory <= 0} onClick={() => { addToCart(product.id, 1); addToast({ tone: 'success', title: 'Added to bag', description: product.name }); }}>
                          Add to bag
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const RecentlyViewedPage = () => {
  usePageMeta({ title: 'Recently Viewed | Glowvia Skin', description: 'Return to the Glowvia Skin formulas you viewed most recently in this browser.', path: '/recently-viewed' });
  const products = useCatalogStore((state) => state.products);
  const recentlyViewed = useShopStore((state) => state.recentlyViewed);
  const clear = useShopStore((state) => state.clearRecentlyViewed);
  const recent = recentlyViewed.map((id) => products.find((product) => product.id === id)).filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div className="section page-shell">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Recently viewed' }]} />
        <div className="page-title-row" style={{ marginTop: '1rem' }}>
          <div>
            <p className="eyebrow">Your browsing history</p>
            <h1>Recently viewed</h1>
          </div>
          <p className="page-title-row__meta">Stored only in this browser, up to 12 formulas. Clearing it does not affect your bag or wishlist.</p>
        </div>
        {recent.length === 0 ? (
          <EmptyState
            title="Nothing viewed yet."
            description="As you open product pages, the last 12 formulas will appear here for easy comparison."
            action={{ label: 'Start with the bestsellers', to: '/best-sellers' }}
          />
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button type="button" className="btn btn--outline btn--small" onClick={clear}>Clear history</button>
            </div>
            <ProductGrid products={recent} />
          </>
        )}
      </div>
    </div>
  );
};
