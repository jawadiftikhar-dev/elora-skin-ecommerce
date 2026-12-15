import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, PackageSearch, Truck } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { formatDate, formatDateTime, formatPrice, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { Badge } from '../ui/ProductBits';
import { SmartImage } from '../ui/SmartImage';
import { FormField } from '../ui/FormBits';

export const OrderTracker = () => {
  const orders = useAccountStore((state) => state.orders);
  const session = useAccountStore((state) => state.session);
  const customers = useAccountStore((state) => state.customers);
  const [reference, setReference] = useState('');
  const [email, setEmail] = useState(session?.email ?? '');
  const [error, setError] = useState('');
  const [foundId, setFoundId] = useState<string | null>(null);
  const order = orders.find((entry) => entry.id === foundId) ?? null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const match = orders.find(
      (entry) =>
        entry.reference.toLowerCase() === reference.trim().toLowerCase() &&
        entry.customerEmail.toLowerCase() === email.trim().toLowerCase(),
    );
    if (!match) {
      setFoundId(null);
      setError('No demonstration order matches that reference and email. Check the reference or use the demo helper below.');
      return;
    }
    setError('');
    setFoundId(match.id);
  };

  const useDemoOrder = () => {
    const demo = orders.find((entry) => entry.reference === 'GLV-261209-4821') ?? orders[0];
    if (!demo) return;
    setReference(demo.reference);
    setEmail(demo.customerEmail);
    setFoundId(demo.id);
    setError('');
  };

  const customer = session ? customers.find((entry) => entry.id === session.customerId) : null;
  const myOrders = customer ? orders.filter((entry) => entry.customerId === customer.id) : [];

  return (
    <div>
      <div className="tracking-form">
        <form onSubmit={submit} noValidate>
          <div className="form-grid">
            <FormField label="Order reference" htmlFor="track-ref" hint="Format: GLV-YYMMDD-XXXX" required>
              <input id="track-ref" value={reference} onChange={(event) => setReference(event.target.value)} placeholder="GLV-261209-4821" autoComplete="off" />
            </FormField>
            <FormField label="Email used on the order" htmlFor="track-email" required>
              <input id="track-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email"  placeholder="customer@glowvia.example"/>
            </FormField>
            {error && <p className="field__error" role="alert">{error}</p>}
            <button type="submit" className="btn btn--solid">Track demonstration order <ArrowRight size={15} /></button>
          </div>
        </form>
        <p style={{ marginTop: '1rem', fontSize: '0.62rem', color: 'var(--ink-3)', lineHeight: 1.6 }}>
          Tracking is simulated from demo order statuses. No courier is contacted. For the purpose of this demonstration, use the seeded order below.
        </p>
        <button type="button" className="text-link" style={{ marginTop: '0.6rem', fontSize: '0.56rem' }} onClick={useDemoOrder}>
          Fill demo order details
        </button>
      </div>

      {session && myOrders.length > 0 && (
        <div style={{ marginTop: '1.5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>Your demo orders</p>
          <div className="checkout-order-summary">
            {myOrders.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => { setFoundId(entry.id); setReference(entry.reference); setEmail(entry.customerEmail); setError(''); }}
                style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', padding: '0.4rem 0', borderBottom: '1px solid var(--line)', fontSize: '0.7rem', textAlign: 'left' }}
              >
                <span>{entry.reference}</span>
                <span>{formatPrice(entry.total)} · {orderStatusLabel(entry.status)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {order && (
        <div className="tracking-result">
          <div className="tracking-result__head">
            <div>
              <p className="eyebrow">Reference {order.reference}</p>
              <h2 style={{ fontSize: '1.8rem', marginTop: '0.3rem' }}>A demonstration order.</h2>
              <p style={{ fontSize: '0.7rem', color: 'var(--ink-3)', marginTop: '0.2rem' }}>
                Placed {formatDate(order.createdAt)} · {order.items.reduce((sum, item) => sum + item.quantity, 0)} items · {formatPrice(order.total)}
              </p>
            </div>
            <Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge>
          </div>

          <div className="tracking-timeline">
            {order.timeline.map((event, index) => (
              <div className={`tracking-event ${index <= order.timeline.length - 1 ? 'is-reached' : ''}`} key={`${event.status}-${event.at}`}>
                <span className="tracking-event__dot"><Check size={10} /></span>
                <div className="tracking-event__body">
                  <p>{orderStatusLabel(event.status)}</p>
                  <span>{event.note}</span>
                </div>
                <span className="tracking-event__date">{formatDateTime(event.at)}</span>
              </div>
            ))}
          </div>

          <div className="tracking-result__head" style={{ borderTop: '1px solid var(--line)', borderBottom: 0, paddingTop: '1rem', marginTop: '1.2rem', marginBottom: 0 }}>
            <div>
              <p className="eyebrow">Delivering to</p>
              <p style={{ fontSize: '0.78rem', marginTop: '0.4rem', lineHeight: 1.6 }}>
                {order.shippingAddress.fullName}<br />
                {order.shippingAddress.building ? `${order.shippingAddress.building}, ` : ''}{order.shippingAddress.street}<br />
                {order.shippingAddress.area}, {order.shippingAddress.city} {order.shippingAddress.postalCode}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="eyebrow">Method</p>
              <p style={{ fontSize: '0.75rem', marginTop: '0.4rem' }}>{order.shippingMethod === 'express' ? 'Express · 1–2 working days' : 'Standard · 3–5 working days'}</p>
            </div>
          </div>

          <div style={{ marginTop: '1rem', borderTop: '1px solid var(--line)', paddingTop: '1rem' }}>
            {order.items.map((item) => (
              <div className="confirmation-item" key={item.productId}>
                <SmartImage src={item.image} alt="" aspect="1 / 1" />
                <span><Link to={`/product/${item.slug}`}>{item.name}</Link><br /><span style={{ color: 'var(--ink-3)', fontSize: '0.6rem' }}>{item.size} × {item.quantity}</span></span>
                <em>{formatPrice(item.price * item.quantity)}</em>
              </div>
            ))}
          </div>

          <p className="tracking-event__date" style={{ marginTop: '1rem', whiteSpace: 'normal', lineHeight: 1.6 }}>
            <Truck size={13} style={{ display: 'inline', marginRight: '0.3rem' }} />
            Carrier tracking, labels and delivery confirmations require a shipping-provider integration. This timeline is a frontend simulation.
          </p>
        </div>
      )}

      {!order && !error && (
        <div style={{ marginTop: '1.5rem', border: '1px solid var(--line)', padding: '1.2rem', display: 'flex', gap: '0.7rem', alignItems: 'flex-start', background: 'var(--surface)' }}>
          <PackageSearch size={20} style={{ color: 'var(--ink-3)', flexShrink: 0 }} />
          <p style={{ fontSize: '0.75rem', color: 'var(--ink-3)', lineHeight: 1.6 }}>
            Enter an order reference and the email used. In production this endpoint must be authenticated and rate-limited; demo orders are stored in your browser.
          </p>
        </div>
      )}
    </div>
  );
};
