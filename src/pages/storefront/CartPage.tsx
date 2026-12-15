import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Info, Lock, RefreshCw, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { SmartImage } from '../../components/ui/SmartImage';
import { QuantityStepper } from '../../components/ui/ProductBits';
import { EmptyState } from '../../components/ui/Editorial';
import { formatPrice, calculateTotals } from '../../utils/format';
import { getShippingMethod, discountPercent } from '../../utils/format';
import type { ShippingMethod } from '../../types';
import { SHIPPING_METHODS } from '../../config/site';
import { validateCoupon } from '../../utils/commerce';

export const CartPage = () => {
  usePageMeta({ title: 'Shopping Bag | Glowvia Skin', description: 'Review your Glowvia Skin demonstration bag, apply a sample coupon and choose a delivery method.', path: '/cart' });
  const navigate = useNavigate();
  const cart = useShopStore((state) => state.cart);
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const couponCode = useShopStore((state) => state.couponCode);
  const setCoupon = useShopStore((state) => state.setCoupon);
  const lastShippingMethod = useShopStore((state) => state.lastShippingMethod);
  const setShippingMethod = useShopStore((state) => state.setShippingMethod);
  const addToast = useUIStore((state) => state.addToast);
  const products = useCatalogStore((state) => state.products);
  const coupons = useCatalogStore((state) => state.coupons);
  const settings = useCatalogStore((state) => state.settings);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [shippingMethod, setShipping] = useState<ShippingMethod>(lastShippingMethod);

  const items = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item): item is typeof item & { product: NonNullable<typeof item.product> } => Boolean(item.product));
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const coupon = couponCode ? coupons.find((entry) => entry.code.toUpperCase() === couponCode) : null;
  const totals = calculateTotals({
    subtotal,
    coupon,
    shippingMethod,
    paymentMethod: 'cod',
    freeShippingThreshold: settings.freeShippingThreshold,
    codFee: 0,
    shippingPrices: { standard: settings.standardShipping, express: settings.expressShipping },
  });

  const applyCoupon = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateCoupon(coupons, couponInput, subtotal);
    if (result.error) {
      setCouponError(result.error);
      return;
    }
    setCoupon(result.coupon!.code);
    setCouponError('');
    setCouponInput('');
    addToast({ tone: 'success', title: 'Coupon applied', description: `${result.coupon!.code} · ${result.coupon!.description}` });
  };

  const chooseShipping = (method: ShippingMethod) => {
    setShipping(method);
    setShippingMethod(method);
  };

  return (
    <div className="cart-page">
      <div className="container">
        <div className="page-title-row">
          <div>
            <p className="eyebrow">Your selection</p>
            <h1>Shopping bag</h1>
          </div>
          <p className="page-title-row__meta">
            Prices are in PKR. Delivery and any coupon discount are calculated in the summary. Demonstration checkout — no payment is collected.
          </p>
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag size={28} />}
            title="Your bag is quiet."
            description="Start with one considered formula or explore the Barrier Ritual. You can always save something to your wishlist first."
            action={{ label: 'Shop the catalogue', to: '/shop' }}
          />
        ) : (
          <div className="cart-layout">
            <div>
              <div className="cart-table">
                <div className="cart-table__head" aria-hidden="true">
                  <span>Product</span>
                  <span>Quantity</span>
                  <span>Line total</span>
                  <span />
                </div>
                {items.map((item) => {
                  const saved = wishlist.includes(item.product.id);
                  const off = discountPercent(item.product.price, item.product.compareAtPrice);
                  return (
                    <article className="cart-row" key={item.product.id}>
                      <div className="cart-row__product">
                        <Link to={`/product/${item.product.slug}`} className="cart-row__image">
                          <SmartImage src={item.product.gallery[0].src} alt={item.product.name} aspect="4 / 5" />
                        </Link>
                        <div className="cart-row__info">
                          <p className="cart-row__meta">{item.product.size}{off ? ` · ${off}% off` : ''}</p>
                          <h2><Link to={`/product/${item.product.slug}`}>{item.product.name}</Link></h2>
                          <p>{item.product.subtitle}</p>
                          <div className="cart-row__actions">
                            <button
                              type="button"
                              onClick={() => {
                                const added = toggleWishlist(item.product.id);
                                addToast({ tone: added ? 'success' : 'info', title: added ? 'Saved to wishlist' : 'Removed from wishlist' });
                              }}
                            >
                              <Heart size={12} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save'}
                            </button>
                            <button type="button" onClick={() => { removeFromCart(item.product.id); addToast({ tone: 'info', title: 'Removed from bag', description: item.product.name }); }}>
                              <Trash2 size={12} /> Remove
                            </button>
                          </div>
                        </div>
                      </div>
                      <QuantityStepper value={item.quantity} onChange={(quantity) => updateQuantity(item.product.id, quantity)} max={Math.max(1, Math.min(20, item.product.inventory))} />
                      <span className="cart-row__price">{formatPrice(item.product.price * item.quantity)}</span>
                      <button
                        type="button"
                        className="cart-row__remove"
                        onClick={() => { removeFromCart(item.product.id); addToast({ tone: 'info', title: 'Removed from bag', description: item.product.name }); }}
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <X size={16} />
                      </button>
                    </article>
                  );
                })}
              </div>

              <div className="cart-continue">
                <Link to="/shop" className="text-link"><ArrowLeft size={14} /> Continue shopping</Link>
                <p className="cart-drawer__note">Unopened returns within 14 days. Opened skincare and fragrance are not returnable for hygiene reasons.</p>
              </div>

              <div style={{ marginTop: '2rem', border: '1px solid var(--line)', padding: '1rem', background: 'var(--surface)' }}>
                <p className="eyebrow" style={{ marginBottom: '0.7rem' }}>Delivery estimate</p>
                <div className="shipping-options">
                  {SHIPPING_METHODS.map((method) => {
                    const rate = method.id === 'standard' ? settings.standardShipping : settings.expressShipping;
                    const free = subtotal >= settings.freeShippingThreshold;
                    return (
                      <label className="shipping-option" key={method.id}>
                        <input type="radio" name="cart-shipping" checked={shippingMethod === method.id} onChange={() => chooseShipping(method.id)} />
                        <span className="shipping-option__text"><strong>{method.label}</strong><span>{method.description}</span></span>
                        <span className="shipping-option__price">{free ? 'Complimentary' : formatPrice(rate)}</span>
                      </label>
                    );
                  })}
                </div>
                <p style={{ fontSize: '0.62rem', color: 'var(--ink-3)', marginTop: '0.7rem' }}>
                  {totals.freeShippingRemaining > 0
                    ? `Add ${formatPrice(totals.freeShippingRemaining)} more to unlock complimentary standard delivery.`
                    : 'Your order qualifies for complimentary standard delivery.'}
                </p>
              </div>
            </div>

            <aside className="summary-card" aria-label="Cart summary">
              <h2>Order summary</h2>
              <div className="summary-lines">
                <div className="summary-line"><span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items)</span><span>{formatPrice(subtotal)}</span></div>
                {coupon && !totals.couponError && <div className="summary-line summary-line--discount"><span>Discount ({coupon.code})</span><span>−{formatPrice(totals.discount)}</span></div>}
                <div className="summary-line"><span>Shipping ({getShippingMethod(shippingMethod).label})</span><span>{totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</span></div>
                {totals.freeShippingRemaining > 0 && <p className="summary-card__note">You are {formatPrice(totals.freeShippingRemaining)} from free standard delivery.</p>}
                <div className="summary-line summary-line--total"><span>Total</span><strong>{formatPrice(totals.total)}</strong></div>
              </div>

              {couponCode ? (
                <div className="coupon-applied">
                  <span><Tag size={13} /> <strong>{couponCode}</strong>{coupon ? ` — ${coupon.description}` : ''}</span>
                  <button type="button" onClick={() => { setCoupon(null); addToast({ tone: 'info', title: 'Coupon removed' }); }}>Remove</button>
                </div>
              ) : (
                <form className="coupon-form" onSubmit={applyCoupon}>
                  <label htmlFor="cart-coupon" className="sr-only">Coupon code</label>
                  <input id="cart-coupon" value={couponInput} onChange={(event) => setCouponInput(event.target.value)} placeholder="Coupon code" autoComplete="off" />
                  <button type="submit">Apply</button>
                </form>
              )}
              {couponError && <p className="field__error" role="alert">{couponError}</p>}
              {couponCode && totals.couponError && <p className="field__error" role="alert">{totals.couponError}</p>}
              <p className="coupon-hint">Try <strong>GLOWVIA10</strong> for 10% off in this demonstration.</p>

              <button type="button" className="btn btn--solid" onClick={() => navigate('/checkout')}>
                <Lock size={14} /> Proceed to checkout <ArrowRight size={14} />
              </button>
              <div className="summary-card__trust">
                <span><Truck size={13} /> Nationwide delivery · 3–5 working days</span>
                <span><RefreshCw size={13} /> 14-day unopened returns</span>
                <span><Info size={13} /> Demonstration checkout · no payment collected</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
