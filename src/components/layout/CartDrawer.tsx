import { Link } from 'react-router-dom';
import { ArrowRight, Minus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Drawer } from '../ui/Overlay';
import { useUIStore } from '../../stores/useUIStore';
import { useShopStore } from '../../stores/useShopStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { formatPrice } from '../../utils/format';
import { SmartImage } from '../ui/SmartImage';
import { QuantityStepper } from '../ui/ProductBits';

export const CartDrawer = () => {
  const open = useUIStore((state) => state.cartOpen);
  const close = useUIStore((state) => state.closeCart);
  const cart = useShopStore((state) => state.cart);
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const products = useCatalogStore((state) => state.products);
  const settings = useCatalogStore((state) => state.settings);
  const addToast = useUIStore((state) => state.addToast);

  const items = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item): item is typeof item & { product: NonNullable<typeof item.product> } => Boolean(item.product));
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeRemaining = Math.max(0, settings.freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / settings.freeShippingThreshold) * 100);

  return (
    <Drawer
      open={open}
      onClose={close}
      title={`Your bag (${items.reduce((sum, item) => sum + item.quantity, 0)})`}
      footer={
        items.length > 0 ? (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <p className="cart-drawer__note">Shipping, taxes and any discount are calculated at checkout.</p>
            <div className="cart-drawer__actions">
              <Link to="/cart" className="btn btn--outline" onClick={close}>View bag</Link>
              <Link to="/checkout" className="btn btn--solid" onClick={close}>Checkout <ArrowRight size={15} /></Link>
            </div>
            <p className="cart-drawer__demo">Demonstration checkout · no payment is collected.</p>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="cart-empty">
          <span className="cart-empty__icon" aria-hidden="true"><ShoppingBag size={30} /></span>
          <h3>Your bag is quiet.</h3>
          <p>Add a formula that feels right, or start with the barrier ritual.</p>
          <Link to="/shop" className="btn btn--solid" onClick={close}>Shop the catalogue <ArrowRight size={15} /></Link>
          <Link to="/collections/the-first-shelf" className="text-link" onClick={close}>Explore The First Shelf</Link>
        </div>
      ) : (
        <>
          <div className="cart-progress">
            {freeRemaining > 0 ? (
              <p>You are <strong>{formatPrice(freeRemaining)}</strong> from complimentary delivery.</p>
            ) : (
              <p><strong>Complimentary delivery unlocked.</strong> A small gift note can be added at checkout.</p>
            )}
            <div className="cart-progress__bar" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress to free delivery">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
          <ul className="cart-lines">
            {items.map((item) => {
              const saved = wishlist.includes(item.product.id);
              return (
                <li className="cart-line" key={item.product.id}>
                  <Link to={`/product/${item.product.slug}`} onClick={close} className="cart-line__image">
                    <SmartImage src={item.product.gallery[0].src} alt={item.product.name} aspect="4 / 5" />
                  </Link>
                  <div className="cart-line__info">
                    <div className="cart-line__top">
                      <div>
                        <p className="cart-line__brand">{item.product.size}</p>
                        <h3><Link to={`/product/${item.product.slug}`} onClick={close}>{item.product.name}</Link></h3>
                      </div>
                      <button
                        type="button"
                        className="cart-line__remove"
                        onClick={() => {
                          removeFromCart(item.product.id);
                          addToast({ tone: 'info', title: 'Removed from bag', description: item.product.name });
                        }}
                        aria-label={`Remove ${item.product.name} from bag`}
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <div className="cart-line__bottom">
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(quantity) => updateQuantity(item.product.id, quantity)}
                        max={Math.max(1, Math.min(20, item.product.inventory))}
                      />
                      <span className="cart-line__price">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                    <div className="cart-line__links">
                      <button
                        type="button"
                        onClick={() => {
                          const added = toggleWishlist(item.product.id);
                          addToast({ tone: added ? 'success' : 'info', title: added ? 'Saved to wishlist' : 'Removed from wishlist' });
                        }}
                      >
                        {saved ? 'Saved' : 'Save for later'}
                      </button>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => {
                          removeFromCart(item.product.id);
                          addToast({ tone: 'info', title: 'Removed from bag' });
                        }}
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="cart-drawer__extras">
            <div><Minus size={14} aria-hidden="true" /><span>Free returns on unopened products within 14 days</span></div>
            <div><Minus size={14} aria-hidden="true" /><span>Delivery estimates: 3–5 working days nationwide</span></div>
            <div><Minus size={14} aria-hidden="true" /><span>Codes can be applied at checkout</span></div>
          </div>
        </>
      )}
    </Drawer>
  );
};
