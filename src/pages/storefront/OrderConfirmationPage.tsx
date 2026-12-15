import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { formatDate, formatPrice, orderStatusLabel } from '../../utils/format';
import { Breadcrumbs } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { Badge } from '../../components/ui/ProductBits';

export const OrderConfirmationPage = () => {
  const { reference = '' } = useParams();
  const orders = useAccountStore((state) => state.orders);
  const session = useAccountStore((state) => state.session);
  const order = orders.find((entry) => entry.reference.toLowerCase() === reference.toLowerCase());

  usePageMeta({
    title: order ? `Order ${order.reference} confirmed | Glowvia Skin` : 'Order confirmation | Glowvia Skin',
    description: 'A demonstration Glowvia Skin order confirmation. No payment has been collected and no delivery has been scheduled.',
    noIndex: true,
    path: `/order-confirmation/${reference}`,
  });

  if (!order) {
    return (
      <div className="confirmation-page container">
        <div className="empty-state">
          <h1>Order not found</h1>
          <p>This demonstration order could not be found in this browser. Orders persist in localStorage until the demo data is reset.</p>
          <Link to="/shop" className="btn btn--solid">Return to the shop <ArrowRight size={15} /></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Order confirmation' }]} />
        <div className="confirmation-card" style={{ marginTop: '1.5rem' }}>
          <span className="confirmation-card__icon"><CheckCircle2 size={26} /></span>
          <p className="eyebrow">Demonstration order created</p>
          <h1>Thank you, {order.customerName.split(' ')[0]}.</h1>
          <p className="confirmation-card__intro">
            Your demo order has been added to the local storefront state. It is visible in the admin order list{session ? ' and in your customer dashboard' : ''}. No payment was taken, no courier was booked and no email will be sent.
          </p>

          <div className="confirmation-ref">
            <span>Order ref</span> {order.reference}
            <Badge tone="gold">{orderStatusLabel(order.status)}</Badge>
          </div>

          <div className="confirmation-grid">
            <div>
              <h2>Delivery</h2>
              <p>
                {order.shippingAddress.fullName}<br />
                {order.shippingAddress.building ? `${order.shippingAddress.building}, ` : ''}{order.shippingAddress.street}<br />
                {order.shippingAddress.area}, {order.shippingAddress.city} {order.shippingAddress.postalCode}<br />
                {order.customerPhone}
              </p>
              <p style={{ marginTop: '0.5rem', color: 'var(--ink-3)' }}>{order.shippingMethod === 'express' ? 'Express: 1–2 working days (estimated)' : 'Standard: 3–5 working days (estimated)'}</p>
            </div>
            <div>
              <h2>Payment</h2>
              <p>{order.paymentMethod}</p>
              <p style={{ marginTop: '0.4rem', color: 'var(--ink-3)' }}>Status: {order.paymentStatus === 'unpaid' ? 'Not collected (demo)' : order.paymentStatus}</p>
              <p style={{ marginTop: '0.4rem', color: 'var(--ink-3)' }}>Placed {formatDate(order.createdAt)}</p>
            </div>
          </div>

          <div className="confirmation-items">
            <h2 className="eyebrow" style={{ marginBottom: '0.6rem' }}>In this order</h2>
            {order.items.map((item) => (
              <div className="confirmation-item" key={item.productId}>
                <SmartImage src={item.image} alt="" aspect="1 / 1" />
                <span><Link to={`/product/${item.slug}`}>{item.name}</Link><br /><span style={{ color: 'var(--ink-3)', fontSize: '0.6rem' }}>{item.size} × {item.quantity}</span></span>
                <em>{formatPrice(item.price * item.quantity)}</em>
              </div>
            ))}
            <div className="summary-lines" style={{ marginTop: '0.8rem', borderTop: '1px solid var(--line)', paddingTop: '0.8rem' }}>
              <div className="summary-line"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && <div className="summary-line summary-line--discount"><span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span><span>−{formatPrice(order.discount)}</span></div>}
              <div className="summary-line"><span>Delivery</span><span>{order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)}</span></div>
              {order.codFee > 0 && <div className="summary-line"><span>COD handling</span><span>{formatPrice(order.codFee)}</span></div>}
              <div className="summary-line summary-line--total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div>
            </div>
          </div>

          <div className="confirmation-card__actions">
            <Link to={`/order-tracking?ref=${order.reference}`} className="btn btn--solid">Track this order <ArrowRight size={15} /></Link>
            <Link to={session ? '/account/orders' : '/shop'} className="btn btn--outline">{session ? 'View my orders' : 'Continue shopping'}</Link>
          </div>

          <p className="confirmation-note">
            Demo orders are stored only in this browser's localStorage and can be cleared from Account → Settings or Admin → Settings. Production orders require a backend database, payment verification and fulfilment integration.
          </p>
        </div>
      </div>
    </div>
  );
};
