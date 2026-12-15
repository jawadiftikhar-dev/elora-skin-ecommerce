import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  MapPin,
  MessageSquare,
  Package,
  Printer,
  RotateCcw,
  Star,
  Truck,
} from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { formatDate, formatDateTime, formatPrice, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { Badge } from '../../components/ui/ProductBits';
import { EmptyState } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { Modal, ConfirmDialog } from '../../components/ui/Overlay';
import { FormField } from '../../components/ui/FormBits';

const statusOptions = ['all', 'pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled', 'return-requested'] as const;

export const AccountOrdersPage = () => {
  usePageMeta({ title: 'My Orders | Glowvia Skin', description: 'Your Glowvia Skin demonstration order history.', noIndex: true, path: '/account/orders' });
  const session = useAccountStore((state) => state.session)!;
  const orders = useAccountStore((state) => state.orders);
  const [status, setStatus] = useState<(typeof statusOptions)[number]>('all');
  const [query, setQuery] = useState('');
  const myOrders = useMemo(
    () =>
      orders
        .filter((order) => order.customerId === session.customerId)
        .filter((order) => (status === 'all' ? true : order.status === status))
        .filter((order) => `${order.reference} ${order.items.map((item) => item.name).join(' ')}`.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [orders, session.customerId, status, query],
  );

  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Order history</p>
          <h1>Your <em>orders.</em></h1>
          <p>Open an order to track it, request a return or write a review on a delivered item. All orders are demonstration records.</p>
        </div>
        <Link to="/shop" className="btn btn--outline">Continue shopping</Link>
      </header>

      <div className="account-toolbar">
        <div className="account-filters">
          {statusOptions.map((option) => (
            <button key={option} type="button" className={status === option ? 'is-active' : ''} onClick={() => setStatus(option)}>
              {option === 'all' ? 'All' : orderStatusLabel(option as never)}
            </button>
          ))}
        </div>
        <label className="account-search">
          <span className="sr-only">Search orders</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by reference or product" type="search" />
        </label>
      </div>

      {myOrders.length === 0 ? (
        <EmptyState
          icon={<Package size={26} />}
          title="No orders in this view."
          description="Place a demo order, or clear the search and status filters to see older orders."
          action={{ label: 'Shop the catalogue', to: '/shop' }}
        />
      ) : (
        <div className="orders-table" role="table" aria-label="My orders">
          <div className="orders-table__head" role="row">
            <span>Order</span><span>Placed</span><span>Items</span><span>Total</span><span>Status</span><span />
          </div>
          {myOrders.map((order) => (
            <Link key={order.id} to={`/account/orders/${order.id}`} className="orders-table__row" role="row">
              <span data-label="Order"><strong>{order.reference}</strong><em>{order.paymentMethod}</em></span>
              <span data-label="Placed">{formatDate(order.createdAt)}</span>
              <span data-label="Items">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
              <span data-label="Total">{formatPrice(order.total)}</span>
              <span data-label="Status"><Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge></span>
              <span className="orders-table__arrow"><ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export const AccountOrderDetailPage = () => {
  const { id = '' } = useParams();
  const session = useAccountStore((state) => state.session)!;
  const orders = useAccountStore((state) => state.orders);
  const returns = useAccountStore((state) => state.returns);
  const reviews = useAccountStore((state) => state.reviews);
  const addReview = useAccountStore((state) => state.addReview);
  const requestReturn = useAccountStore((state) => state.requestReturn);
  const cancelOrder = useAccountStore((state) => state.cancelOrder);
  const products = useCatalogStore((state) => state.products);
  const addToCart = useShopStore((state) => state.addToCart);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const wishlist = useShopStore((state) => state.wishlist);
  const addToast = useUIStore((state) => state.addToast);
  const order = orders.find((entry) => entry.id === id);
  const [reviewItem, setReviewItem] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [returnOpen, setReturnOpen] = useState(false);
  const [returnReason, setReturnReason] = useState('Changed my mind');
  const [returnNote, setReturnNote] = useState('');
  const [returnError, setReturnError] = useState('');
  const [cancelConfirm, setCancelConfirm] = useState(false);

  usePageMeta({
    title: order ? `${order.reference} | Glowvia Skin` : 'Order | Glowvia Skin',
    description: 'Glowvia Skin demonstration order details.',
    noIndex: true,
    path: `/account/orders/${id}`,
  });

  if (!order || order.customerId !== session.customerId) {
    return (
      <div className="account-page">
        <EmptyState
          title="Order not found."
          description="This order does not belong to the current demo account, or it has been removed."
          action={{ label: 'Back to my orders', to: '/account/orders' }}
        />
      </div>
    );
  }

  const currentReturn = returns.find((request) => request.orderId === order.id);
  const delivered = order.status === 'delivered' || order.status === 'return-requested';
  const canCancel = ['pending', 'confirmed'].includes(order.status);

  const submitReview = (event: React.FormEvent) => {
    event.preventDefault();
    if (!reviewItem) return;
    if (reviewTitle.trim().length < 3) {
      setReviewError('Add a short review title.');
      return;
    }
    if (reviewBody.trim().length < 10) {
      setReviewError('Write at least 10 characters so the review is useful.');
      return;
    }
    const item = order.items.find((entry) => entry.productId === reviewItem);
    if (!item) return;
    addReview({ productId: item.productId, productName: item.name, rating, title: reviewTitle.trim(), body: reviewBody.trim() });
    setReviewItem(null);
    setReviewTitle('');
    setReviewBody('');
    setRating(5);
    setReviewError('');
    addToast({ tone: 'success', title: 'Review submitted for moderation', description: 'This demonstration stores the review as pending.' });
  };

  const submitReturn = (event: React.FormEvent) => {
    event.preventDefault();
    if (!delivered) {
      setReturnError('Returns can only be requested for delivered demo orders.');
      return;
    }
    requestReturn(order.id, returnReason, returnNote.trim());
    setReturnOpen(false);
    setReturnNote('');
    setReturnError('');
    addToast({ tone: 'success', title: 'Return requested (demo)', description: 'The request is visible in your account and the demo admin.' });
  };

  const reorder = () => {
    let added = 0;
    order.items.forEach((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (product && product.inventory > 0) {
        addToCart(product.id, item.quantity);
        added += 1;
      }
    });
    if (added > 0) {
      addToast({ tone: 'success', title: 'Added to bag', description: `${added} item${added === 1 ? '' : 's'} from ${order.reference}.` });
    } else {
      addToast({ tone: 'error', title: 'Nothing could be added', description: 'These formulas are out of stock in the demo catalogue.' });
    }
  };

  return (
    <div className="account-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
        <Link to="/account/orders" className="text-link"><ArrowLeft size={13} /> Back to orders</Link>
        <button type="button" className="text-link" onClick={() => window.print()}><Printer size={13} /> Print summary</button>
      </div>
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Order {order.reference}</p>
          <h1>Placed <em>{formatDate(order.createdAt)}.</em></h1>
          <p>{order.items.length} formulas · {order.paymentMethod} · {order.shippingMethod === 'express' ? 'Express' : 'Standard'} delivery</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge>
          <Link to={`/order-tracking?ref=${order.reference}`} className="btn btn--outline btn--small"><Truck size={14} /> Track</Link>
        </div>
      </header>

      {order.isDemo && (
        <div className="account-note">
          <Package size={16} />
          <p>This is a demonstration order. No payment was collected, no courier was booked and no email was sent. Actions below update the demo state.</p>
        </div>
      )}

      <div className="account-columns">
        <section className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Items</p><h2>What is in this parcel.</h2></div></div>
          <div className="account-order-items">
            {order.items.map((item) => {
              const saved = wishlist.includes(item.productId);
              const alreadyReviewed = reviews.some((review) => review.productId === item.productId && review.customerName === session.name);
              return (
                <div className="account-order-item" key={item.productId}>
                  <Link to={`/product/${item.slug}`} className="account-order-item__image"><SmartImage src={item.image} alt={item.name} aspect="4 / 5" /></Link>
                  <div className="account-order-item__info">
                    <h3><Link to={`/product/${item.slug}`}>{item.name}</Link></h3>
                    <p>{item.size} · Qty {item.quantity}</p>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                    <div className="account-order-item__actions">
                      <button type="button" onClick={() => { const added = toggleWishlist(item.productId); addToast({ tone: added ? 'success' : 'info', title: added ? 'Saved to wishlist' : 'Removed from wishlist' }); }}>
                        <Heart size={12} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save'}
                      </button>
                      {delivered && (
                        <button type="button" onClick={() => setReviewItem(item.productId)} disabled={alreadyReviewed}>
                          <MessageSquare size={12} /> {alreadyReviewed ? 'Review submitted' : 'Write a review'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="account-order-totals">
            <div><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            {order.discount > 0 && <div><span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span><span>−{formatPrice(order.discount)}</span></div>}
            <div><span>Delivery</span><span>{order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)}</span></div>
            {order.codFee > 0 && <div><span>COD handling</span><span>{formatPrice(order.codFee)}</span></div>}
            <div className="is-total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div>
          </div>
        </section>

        <aside className="account-card account-card--profile">
          <div className="account-card__head"><div><p className="eyebrow">Delivery</p><h2>Address & method.</h2></div></div>
          <div className="account-address-block">
            <MapPin size={15} />
            <p>
              <strong>{order.shippingAddress.fullName}</strong><br />
              {order.shippingAddress.building ? `${order.shippingAddress.building}, ` : ''}{order.shippingAddress.street}<br />
              {order.shippingAddress.area}, {order.shippingAddress.city}<br />
              {order.shippingAddress.phone}
            </p>
          </div>
          <dl className="account-summary-dl">
            <div><dt>Method</dt><dd>{order.shippingMethod === 'express' ? 'Express · 1–2 days' : 'Standard · 3–5 days'}</dd></div>
            <div><dt>Payment</dt><dd>{order.paymentMethod}</dd></div>
            <div><dt>Payment status</dt><dd>{order.paymentStatus === 'unpaid' ? 'Not collected (demo)' : order.paymentStatus}</dd></div>
            <div><dt>Estimated</dt><dd>{order.status === 'delivered' ? 'Delivered' : order.status === 'cancelled' ? 'Cancelled' : '3–5 working days'}</dd></div>
          </dl>
          <div className="account-actions">
            <Link to={`/account/track-order`} className="btn btn--outline btn--small btn--full">Track this order</Link>
            <button type="button" className="btn btn--small btn--full" onClick={reorder}>Reorder items</button>
            {delivered && !currentReturn && <button type="button" className="btn btn--outline btn--small btn--full" onClick={() => setReturnOpen(true)}><RotateCcw size={13} /> Request a return</button>}
            {currentReturn && <div className="account-return-status"><Badge tone="blush">Return {currentReturn.status}</Badge><span>Requested {formatDate(currentReturn.createdAt)}</span></div>}
            {canCancel && <button type="button" className="btn btn--ghost btn--small btn--full" onClick={() => setCancelConfirm(true)}>Cancel demo order</button>}
          </div>
        </aside>
      </div>

      <section className="account-card" style={{ marginTop: '1.2rem' }}>
        <div className="account-card__head"><div><p className="eyebrow">Timeline</p><h2>Order events.</h2></div></div>
        <div className="tracking-timeline">
          {order.timeline.map((event, index) => (
            <div className={`tracking-event ${index >= 0 ? 'is-reached' : ''}`} key={`${event.status}-${event.at}`}>
              <span className="tracking-event__dot"><Check size={10} /></span>
              <div className="tracking-event__body"><p>{orderStatusLabel(event.status)}</p><span>{event.note}</span></div>
              <span className="tracking-event__date">{formatDateTime(event.at)}</span>
            </div>
          ))}
        </div>
        <p className="account-muted" style={{ marginTop: '0.8rem' }}>Timeline is a simulation. Carrier events require a courier integration.</p>
      </section>

      <Modal open={Boolean(reviewItem)} onClose={() => { setReviewItem(null); setReviewError(''); }} title="Write a review" eyebrow="Delivered demo purchase" size="md">
        <form onSubmit={submitReview} className="form-grid">
          <p style={{ fontSize: '0.72rem', color: 'var(--ink-3)', lineHeight: 1.6 }}>Reviews submitted here are stored as pending demonstration content and are clearly labelled. They are not verified reviews.</p>
          <div>
            <span className="field__label">Rating</span>
            <div style={{ display: 'flex', gap: '0.2rem', marginTop: '0.4rem' }} role="group" aria-label="Review rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => setRating(star)} aria-label={`${star} star${star === 1 ? '' : 's'}`} aria-pressed={rating === star} style={{ color: rating >= star ? 'var(--sage-deep)' : 'var(--ink-muted)', padding: '0.15rem' }}>
                  <Star size={24} fill={rating >= star ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          </div>
          <FormField label="Review title" htmlFor="review-title" required>
            <input id="review-title" value={reviewTitle} onChange={(event) => setReviewTitle(event.target.value)} maxLength={80} placeholder="A short summary" />
          </FormField>
          <FormField label="Your review" htmlFor="review-body" required hint={`${reviewBody.length}/500`}>
            <textarea id="review-body" value={reviewBody} onChange={(event) => setReviewBody(event.target.value.slice(0, 500))} rows={4} placeholder="Texture, use experience, fragrance…" />
          </FormField>
          {reviewError && <p className="field__error" role="alert">{reviewError}</p>}
          <div className="form-actions">
            <button type="button" className="btn btn--outline" onClick={() => setReviewItem(null)}>Cancel</button>
            <button type="submit" className="btn btn--solid">Submit review</button>
          </div>
        </form>
      </Modal>

      <Modal open={returnOpen} onClose={() => setReturnOpen(false)} title="Request a return" eyebrow="Demonstration flow" size="md">
        <form onSubmit={submitReturn} className="form-grid">
          <p style={{ fontSize: '0.72rem', color: 'var(--ink-3)', lineHeight: 1.6 }}>Unopened products can be requested within 14 days. Opened skincare and fragrance are excluded for hygiene reasons. No refund is processed in this demonstration.</p>
          <FormField label="Reason" htmlFor="return-reason" required>
            <select id="return-reason" value={returnReason} onChange={(event) => setReturnReason(event.target.value)}>
              <option>Changed my mind</option>
              <option>Arrived damaged</option>
              <option>Incorrect item</option>
              <option>Allergic reaction (seek medical advice if severe)</option>
              <option>Other</option>
            </select>
          </FormField>
          <FormField label="Additional note" htmlFor="return-note" optional>
            <textarea id="return-note" value={returnNote} onChange={(event) => setReturnNote(event.target.value.slice(0, 500))} rows={3} placeholder="Tell the demo care team what happened." />
          </FormField>
          {returnError && <p className="field__error" role="alert">{returnError}</p>}
          <div className="form-actions">
            <button type="button" className="btn btn--outline" onClick={() => setReturnOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn--solid">Submit demo return</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={cancelConfirm}
        onClose={() => setCancelConfirm(false)}
        onConfirm={() => { cancelOrder(order.id); addToast({ tone: 'info', title: 'Demo order cancelled', description: order.reference }); }}
        title="Cancel this demonstration order?"
        description="This updates the local demo status and timeline. It does not contact a courier or reverse a payment, because none was made."
        confirmLabel="Cancel demo order"
        destructive
      />
    </div>
  );
};
