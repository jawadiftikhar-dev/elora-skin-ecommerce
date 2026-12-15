import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Printer, RotateCcw, Truck, X } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { formatDate, formatDateTime, formatPrice, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { AdminCard, AdminChip, AdminEmpty, AdminPageHeader, AdminPagination, AdminSearch, AdminTableEmpty, AdminToolbar } from '../../components/admin/AdminUI';
import { Badge } from '../../components/ui/ProductBits';
import { SmartImage } from '../../components/ui/SmartImage';
import { ConfirmDialog } from '../../components/ui/Overlay';
import type { OrderStatus, PaymentStatus } from '../../types';

const PAGE_SIZE = 10;
const statuses: OrderStatus[] = ['pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled', 'return-requested', 'returned'];

export const AdminOrdersPage = () => {
  usePageMeta({ title: 'Orders | Glowvia Admin', description: 'Manage demonstration orders.', noIndex: true, path: '/admin/orders' });
  const orders = useAccountStore((state) => state.orders);
  const customers = useAccountStore((state) => state.customers);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [payment, setPayment] = useState('all');
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () => orders
      .filter((order) => (status === 'all' ? true : order.status === status))
      .filter((order) => (payment === 'all' ? true : order.paymentStatus === payment))
      .filter((order) => `${order.reference} ${order.customerName} ${order.customerEmail} ${order.customerPhone}`.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [orders, status, payment, query],
  );
  const pages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const revenue = orders.filter((order) => order.status !== 'cancelled').reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Commerce"
        title={<>Orders <em>({orders.length})</em></>}
        description="Every demonstration order, including new checkout orders. Update statuses, payment state and return requests locally."
        actions={<button type="button" className="admin-btn" onClick={() => window.print()}><Printer size={15} /> Print list</button>}
      />
      <div className="admin-stats admin-stats--compact">
        <div className="admin-mini-stat"><span>Demo revenue</span><strong>{formatPrice(revenue)}</strong></div>
        <div className="admin-mini-stat"><span>Pending</span><strong>{orders.filter((order) => order.status === 'pending').length}</strong></div>
        <div className="admin-mini-stat"><span>In progress</span><strong>{orders.filter((order) => ['confirmed', 'processing', 'packed', 'shipped'].includes(order.status)).length}</strong></div>
        <div className="admin-mini-stat"><span>Delivered</span><strong>{orders.filter((order) => order.status === 'delivered').length}</strong></div>
        <div className="admin-mini-stat"><span>Cancelled</span><strong>{orders.filter((order) => order.status === 'cancelled').length}</strong></div>
      </div>
      <AdminCard>
        <AdminToolbar end={<AdminChip>{filtered.length} results</AdminChip>}>
          <AdminSearch value={query} onChange={(value) => { setQuery(value); setPage(1); }} placeholder="Search reference, customer, phone…" />
          <select className="admin-select" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} aria-label="Filter by order status">
            <option value="all">All statuses</option>
            {statuses.map((entry) => <option key={entry} value={entry}>{orderStatusLabel(entry)}</option>)}
          </select>
          <select className="admin-select" value={payment} onChange={(event) => { setPayment(event.target.value); setPage(1); }} aria-label="Filter by payment status">
            <option value="all">All payments</option>
            <option value="unpaid">Unpaid</option>
            <option value="paid-demo">Paid (demo)</option>
            <option value="refunded-demo">Refunded (demo)</option>
          </select>
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table admin-table--orders">
            <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {shown.length === 0 && <AdminTableEmpty colSpan={8} title="No orders match." description="Change the filters or place a new demo order in the storefront." />}
              {shown.map((order) => {
                const customer = customers.find((entry) => entry.id === order.customerId);
                return (
                  <tr key={order.id}>
                    <td><Link to={`/admin/orders/${order.id}`} className="admin-link">{order.reference}</Link><span className="admin-table-sub">{order.shippingMethod === 'express' ? 'Express' : 'Standard'}</span></td>
                    <td>{order.customerName}<span className="admin-table-sub">{customer?.city ?? order.shippingAddress.city} · {order.customerPhone}</span></td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td>
                    <td><strong>{formatPrice(order.total)}</strong></td>
                    <td><AdminChip tone={order.paymentStatus === 'unpaid' ? 'gold' : 'sage'}>{order.paymentStatus === 'unpaid' ? 'Unpaid' : 'Paid (demo)'}</AdminChip></td>
                    <td><Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge></td>
                    <td><Link to={`/admin/orders/${order.id}`} className="admin-icon-btn" aria-label={`Open ${order.reference}`}><ArrowRight size={14} /></Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <AdminPagination page={page} pages={pages} total={filtered.length} onChange={setPage} />
      </AdminCard>
    </div>
  );
};

export const AdminOrderDetailPage = () => {
  const { id = '' } = useParams();
  const orders = useAccountStore((state) => state.orders);
  const returns = useAccountStore((state) => state.returns);
  const updateOrderStatus = useAccountStore((state) => state.updateOrderStatus);
  const updatePaymentStatus = useAccountStore((state) => state.updatePaymentStatus);
  const cancelOrder = useAccountStore((state) => state.cancelOrder);
  const updateReturnStatus = useAccountStore((state) => state.updateReturnStatus);
  const customers = useAccountStore((state) => state.customers);
  const addToast = useUIStore((state) => state.addToast);
  const order = orders.find((entry) => entry.id === id);
  const [nextStatus, setNextStatus] = useState<OrderStatus>(order?.status ?? 'pending');
  const [statusNote, setStatusNote] = useState('');
  const [nextPayment, setNextPayment] = useState<PaymentStatus>(order?.paymentStatus ?? 'unpaid');
  const [cancelOpen, setCancelOpen] = useState(false);

  usePageMeta({ title: order ? `${order.reference} | Glowvia Admin` : 'Order | Glowvia Admin', description: 'Demonstration order detail.', noIndex: true, path: `/admin/orders/${id}` });

  if (!order) {
    return (
      <div className="admin-page">
        <AdminEmpty title="Order not found" description="This demo order may have been removed from local state." action={<Link to="/admin/orders" className="admin-btn">Back to orders</Link>} />
      </div>
    );
  }

  const customer = customers.find((entry) => entry.id === order.customerId);
  const orderReturns = returns.filter((request) => request.orderId === order.id);

  return (
    <div className="admin-page">
      <div style={{ marginBottom: '0.8rem' }}><Link to="/admin/orders" className="admin-text-btn"><ArrowLeft size={13} /> All orders</Link></div>
      <AdminPageHeader
        eyebrow={`Order ${order.reference}`}
        title={<>Order <em>detail.</em></>}
        description={`Placed ${formatDateTime(order.createdAt)} · ${order.items.reduce((sum, item) => sum + item.quantity, 0)} items · ${order.paymentMethod}`}
        actions={<><button type="button" className="admin-btn" onClick={() => window.print()}><Printer size={15} /> Print</button><Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge></>}
      />
      <div className="admin-order-layout">
        <div>
          <AdminCard title="Items" subtitle="Prices captured at demonstration checkout">
            <div className="admin-order-items">
              {order.items.map((item) => (
                <div className="admin-order-item" key={item.productId}>
                  <SmartImage src={item.image} alt={item.name} aspect="1 / 1" />
                  <div><Link to={`/admin/products/${item.productId}/edit`} className="admin-link">{item.name}</Link><span>{item.size} · Qty {item.quantity} · {formatPrice(item.price)}</span></div>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>
              ))}
            </div>
            <div className="admin-order-totals">
              <div><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && <div><span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span><span>−{formatPrice(order.discount)}</span></div>}
              <div><span>Delivery</span><span>{order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)}</span></div>
              {order.codFee > 0 && <div><span>COD handling</span><span>{formatPrice(order.codFee)}</span></div>}
              <div className="is-total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div>
            </div>
          </AdminCard>

          <AdminCard title="Timeline" subtitle="Demonstration events">
            <div className="tracking-timeline">
              {order.timeline.map((event) => (
                <div className="tracking-event is-reached" key={`${event.status}-${event.at}`}>
                  <span className="tracking-event__dot"><CheckCircle2 size={10} /></span>
                  <div className="tracking-event__body"><p>{orderStatusLabel(event.status)}</p><span>{event.note}</span></div>
                  <span className="tracking-event__date">{formatDateTime(event.at)}</span>
                </div>
              ))}
            </div>
          </AdminCard>

          {orderReturns.length > 0 && (
            <AdminCard title="Return requests" subtitle="Demo aftercare">
              {orderReturns.map((request) => (
                <div className="admin-return-row" key={request.id}>
                  <div><strong>{request.reason}</strong><p>{request.note || 'No additional note.'}</p><span>{formatDate(request.createdAt)}</span></div>
                  <div className="admin-row-actions">
                    <AdminChip tone={request.status === 'requested' ? 'gold' : request.status === 'approved' ? 'sage' : 'neutral'}>{request.status}</AdminChip>
                    <button type="button" className="admin-text-btn" onClick={() => { updateReturnStatus(request.id, 'approved'); addToast({ tone: 'success', title: 'Return approved (demo)' }); }}>Approve</button>
                    <button type="button" className="admin-text-btn" onClick={() => { updateReturnStatus(request.id, 'rejected'); addToast({ tone: 'info', title: 'Return rejected (demo)' }); }}>Reject</button>
                  </div>
                </div>
              ))}
            </AdminCard>
          )}
        </div>

        <aside>
          <AdminCard title="Order status" subtitle="Updates the demo state and timeline">
            <div className="admin-form-grid">
              <div className="admin-field">
                <label htmlFor="admin-order-status">New status</label>
                <select id="admin-order-status" value={nextStatus} onChange={(event) => setNextStatus(event.target.value as OrderStatus)}>
                  {statuses.map((entry) => <option key={entry} value={entry}>{orderStatusLabel(entry)}</option>)}
                </select>
              </div>
              <div className="admin-field">
                <label htmlFor="admin-order-note">Timeline note</label>
                <input id="admin-order-note" value={statusNote} onChange={(event) => setStatusNote(event.target.value)} placeholder="Optional note for the timeline" />
              </div>
              <button type="button" className="admin-btn admin-btn--primary admin-btn--full" onClick={() => { updateOrderStatus(order.id, nextStatus, statusNote); setStatusNote(''); addToast({ tone: 'success', title: 'Order status updated', description: `${order.reference} → ${orderStatusLabel(nextStatus)}` }); }}><Truck size={14} /> Update status</button>
              {!['delivered', 'cancelled', 'returned'].includes(order.status) && <button type="button" className="admin-btn admin-btn--full" onClick={() => setCancelOpen(true)}><X size={14} /> Cancel order</button>}
            </div>
          </AdminCard>

          <AdminCard title="Payment" subtitle="Demo payment state">
            <div className="admin-field">
              <label htmlFor="admin-payment-status">Payment status</label>
              <select id="admin-payment-status" value={nextPayment} onChange={(event) => setNextPayment(event.target.value as PaymentStatus)}>
                <option value="unpaid">Unpaid</option>
                <option value="paid-demo">Paid (demo marker)</option>
                <option value="refunded-demo">Refunded (demo marker)</option>
              </select>
            </div>
            <button type="button" className="admin-btn admin-btn--full" style={{ marginTop: '0.6rem' }} onClick={() => { updatePaymentStatus(order.id, nextPayment); addToast({ tone: 'success', title: 'Payment state updated (demo)' }); }}>Save payment state</button>
            <p className="admin-note">No real payment is processed. This marker changes local state only.</p>
          </AdminCard>

          <AdminCard title="Customer & delivery" subtitle="Snapshot at order time">
            <dl className="admin-detail-list">
              <div><dt>Customer</dt><dd>{order.customerName}</dd></div>
              <div><dt>Email</dt><dd>{order.customerEmail}</dd></div>
              <div><dt>Phone</dt><dd>{order.customerPhone}</dd></div>
              <div><dt>City</dt><dd>{order.shippingAddress.city}</dd></div>
              <div><dt>Account</dt><dd>{customer ? customer.email : 'Guest record'}</dd></div>
              <div><dt>Method</dt><dd>{order.shippingMethod === 'express' ? 'Express' : 'Standard'}</dd></div>
            </dl>
            <div className="admin-address">
              <p>{order.shippingAddress.fullName}<br />{order.shippingAddress.building ? `${order.shippingAddress.building}, ` : ''}{order.shippingAddress.street}<br />{order.shippingAddress.area}, {order.shippingAddress.city} {order.shippingAddress.postalCode}<br />{order.shippingAddress.phone}</p>
              {order.shippingAddress.instructions && <em>{order.shippingAddress.instructions}</em>}
            </div>
            {order.notes && <div className="admin-note"><strong>Order notes:</strong> {order.notes}</div>}
          </AdminCard>
          <AdminCard title="Demo boundary">
            <p className="admin-note"><RotateCcw size={13} /> Status changes do not contact a courier or customer. Replace with server workflows, emails and carrier APIs before launch.</p>
          </AdminCard>
        </aside>
      </div>

      <ConfirmDialog open={cancelOpen} onClose={() => setCancelOpen(false)} onConfirm={() => { cancelOrder(order.id); setNextStatus('cancelled'); addToast({ tone: 'info', title: 'Order cancelled (demo)', description: order.reference }); }} title="Cancel this order?" description="The order status becomes cancelled and an event is added to the demo timeline. No payment reversal or courier cancellation occurs." confirmLabel="Cancel order" destructive />
    </div>
  );
};
