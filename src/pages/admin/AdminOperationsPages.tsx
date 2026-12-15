import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Minus, Plus, Save, Trash2, X } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { getCustomerOrderStats } from '../../utils/analytics';
import { formatDate, formatPrice, isValidPakistaniPhone, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { AdminCard, AdminChip, AdminPageHeader, AdminSearch, AdminTableEmpty, AdminToolbar } from '../../components/admin/AdminUI';
import { Badge, Stars } from '../../components/ui/ProductBits';
import { Modal, ConfirmDialog } from '../../components/ui/Overlay';
import { FormField } from '../../components/ui/FormBits';
import { SmartImage } from '../../components/ui/SmartImage';
import type { Customer } from '../../types';

/* ------------------------------------------------------------------ customers */
export const AdminCustomersPage = () => {
  usePageMeta({ title: 'Customers | Glowvia Admin', description: 'Manage demonstration customer records.', noIndex: true, path: '/admin/customers' });
  const customers = useAccountStore((state) => state.customers);
  const orders = useAccountStore((state) => state.orders);
  const addresses = useAccountStore((state) => state.addresses);
  const updateCustomer = useAccountStore((state) => state.updateCustomerAdmin);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = customers.find((customer) => customer.id === selectedId);
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', status: 'active' as Customer['status'], notes: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (selected) setForm({ name: selected.name, email: selected.email, phone: selected.phone, city: selected.city, status: selected.status, notes: selected.notes ?? '' });
  }, [selected]);

  const filtered = useMemo(
    () => customers
      .filter((customer) => (status === 'all' ? true : customer.status === status))
      .filter((customer) => `${customer.name} ${customer.email} ${customer.phone} ${customer.city}`.toLowerCase().includes(query.toLowerCase())),
    [customers, status, query],
  );

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;
    if (!form.name.trim() || !form.email.trim()) { setError('Name and email are required.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) { setError('Enter a valid email address.'); return; }
    if (!isValidPakistaniPhone(form.phone)) { setError('Enter a valid Pakistani mobile number.'); return; }
    updateCustomer(selected.id, { ...form, email: form.email.trim().toLowerCase(), name: form.name.trim(), notes: form.notes.trim() });
    setSelectedId(null);
    setError('');
    addToast({ tone: 'success', title: 'Customer updated', description: form.name });
  };

  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow="Customer records" title={<>Customers <em>({customers.filter((customer) => customer.role === 'customer').length})</em></>} description="Demo customer records created by seed data, registration and guest checkout. Contact edits are local; no production authentication is present." />
      <div className="admin-stats admin-stats--compact">
        <div className="admin-mini-stat"><span>Active</span><strong>{customers.filter((customer) => customer.status === 'active').length}</strong></div>
        <div className="admin-mini-stat"><span>Inactive</span><strong>{customers.filter((customer) => customer.status === 'inactive').length}</strong></div>
        <div className="admin-mini-stat"><span>With orders</span><strong>{customers.filter((customer) => orders.some((order) => order.customerId === customer.id)).length}</strong></div>
        <div className="admin-mini-stat"><span>Total accounts</span><strong>{customers.length}</strong></div>
        <div className="admin-mini-stat"><span>Admin roles</span><strong>{customers.filter((customer) => customer.role === 'admin').length}</strong></div>
      </div>
      <AdminCard>
        <AdminToolbar end={<AdminChip>{filtered.length} records</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search name, email, phone, city…" />
          <select className="admin-select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by customer status">
            <option value="all">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option>
          </select>
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Customer</th><th>Contact</th><th>City</th><th>Orders</th><th>Spend</th><th>Joined</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {filtered.length === 0 && <AdminTableEmpty colSpan={8} title="No customers match." description="Change the filters or create a demo account from the storefront." />}
              {filtered.map((customer) => {
                const stats = getCustomerOrderStats(orders, customer.id);
                return (
                  <tr key={customer.id}>
                    <td><strong>{customer.name}</strong><span className="admin-table-sub">{customer.role === 'admin' ? 'Admin role' : customer.id}{customer.notes ? ' · Has notes' : ''}</span></td>
                    <td>{customer.email}<span className="admin-table-sub">{customer.phone}</span></td>
                    <td>{customer.city}</td>
                    <td>{stats.count}</td>
                    <td>{formatPrice(stats.spent)}</td>
                    <td>{formatDate(customer.joinedAt)}</td>
                    <td><AdminChip tone={customer.status === 'active' ? 'sage' : 'neutral'}>{customer.status}</AdminChip></td>
                    <td><button type="button" className="admin-icon-btn" onClick={() => { setError(''); setSelectedId(customer.id); }} aria-label={`Open ${customer.name}`}><Eye size={14} /></button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={Boolean(selected)} onClose={() => setSelectedId(null)} title={selected?.name ?? 'Customer'} eyebrow="Demo customer record" size="lg">
        {selected && (
          <div className="admin-customer-detail">
            <div className="admin-customer-summary">
              <div><span>Demo spend</span><strong>{formatPrice(getCustomerOrderStats(orders, selected.id).spent)}</strong></div>
              <div><span>Orders</span><strong>{getCustomerOrderStats(orders, selected.id).count}</strong></div>
              <div><span>Joined</span><strong>{formatDate(selected.joinedAt)}</strong></div>
              <div><span>Role</span><strong>{selected.role}</strong></div>
            </div>
            <div className="admin-customer-columns">
              <form onSubmit={submit} className="form-grid">
                <h3 className="admin-subheading">Contact details</h3>
                <FormField label="Name" htmlFor="customer-name"><input id="customer-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}  placeholder="Ayesha Khan"/></FormField>
                <FormField label="Email" htmlFor="customer-email"><input id="customer-email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })}  placeholder="customer@example.com"/></FormField>
                <div className="field-row">
                  <FormField label="Phone" htmlFor="customer-phone"><input id="customer-phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })}  placeholder="0300 1234567"/></FormField>
                  <FormField label="City" htmlFor="customer-city"><input id="customer-city" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })}  placeholder="Islamabad"/></FormField>
                </div>
                <FormField label="Status" htmlFor="customer-status"><select id="customer-status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as Customer['status'] })}><option value="active">Active</option><option value="inactive">Inactive</option></select></FormField>
                <FormField label="Internal note" htmlFor="customer-notes" hint="Visible in admin only"><textarea id="customer-notes" rows={2} value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })}  placeholder="VIP customer, preferred delivery time, support context?" /></FormField>
                {error && <p className="field__error" role="alert">{error}</p>}
                <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setSelectedId(null)}>Close</button><button type="submit" className="btn btn--solid"><Save size={14} /> Save customer</button></div>
              </form>
              <div>
                <h3 className="admin-subheading">Orders</h3>
                {orders.filter((order) => order.customerId === selected.id).length === 0 ? <p className="admin-note">No demo orders for this customer.</p> : (
                  <div className="admin-customer-orders">
                    {orders.filter((order) => order.customerId === selected.id).map((order) => (
                      <Link key={order.id} to={`/admin/orders/${order.id}`} className="admin-customer-order">
                        <div><strong>{order.reference}</strong><span>{formatDate(order.createdAt)}</span></div>
                        <span>{formatPrice(order.total)}</span>
                        <Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge>
                      </Link>
                    ))}
                  </div>
                )}
                <h3 className="admin-subheading" style={{ marginTop: '1.2rem' }}>Addresses</h3>
                {addresses.filter((address) => address.customerId === selected.id).length === 0 ? <p className="admin-note">No saved addresses.</p> : addresses.filter((address) => address.customerId === selected.id).map((address) => (
                  <div key={address.id} className="admin-address" style={{ marginBottom: '0.6rem' }}>
                    <p>{address.label} — {address.fullName}<br />{address.street}, {address.area}, {address.city}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

/* ------------------------------------------------------------------ inventory */
export const AdminInventoryPage = () => {
  usePageMeta({ title: 'Inventory | Glowvia Admin', description: 'Manage demonstration stock levels.', noIndex: true, path: '/admin/inventory' });
  const products = useCatalogStore((state) => state.products);
  const updateStock = useCatalogStore((state) => state.updateStock);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [values, setValues] = useState<Record<string, number>>({});

  useEffect(() => {
    setValues(Object.fromEntries(products.map((product) => [product.id, product.inventory])));
  }, [products]);

  const filtered = useMemo(
    () => products
      .filter((product) => {
        if (filter === 'low') return product.inventory > 0 && product.inventory <= 15;
        if (filter === 'out') return product.inventory <= 0;
        if (filter === 'ok') return product.inventory > 15;
        return true;
      })
      .filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase())),
    [products, filter, query],
  );

  const changed = products.filter((product) => values[product.id] !== undefined && values[product.id] !== product.inventory);

  const saveAll = () => {
    changed.forEach((product) => updateStock(product.id, Math.max(0, Number(values[product.id]) || 0)));
    addToast({ tone: 'success', title: 'Inventory updated', description: `${changed.length} product${changed.length === 1 ? '' : 's'} saved.` });
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Stock control"
        title={<>Inventory <em>({products.length})</em></>}
        description="Adjust demo stock in place. Checkout decrements stock as orders are placed; cancelling an order does not automatically restore it."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={saveAll} disabled={changed.length === 0}><Save size={15} /> Save {changed.length > 0 ? `${changed.length} changes` : 'changes'}</button>}
      />
      <div className="admin-stats admin-stats--compact">
        <div className="admin-mini-stat"><span>Total units</span><strong>{products.reduce((sum, product) => sum + product.inventory, 0)}</strong></div>
        <div className="admin-mini-stat"><span>Low stock</span><strong>{products.filter((product) => product.inventory > 0 && product.inventory <= 15).length}</strong></div>
        <div className="admin-mini-stat"><span>Out of stock</span><strong>{products.filter((product) => product.inventory <= 0).length}</strong></div>
        <div className="admin-mini-stat"><span>Healthy</span><strong>{products.filter((product) => product.inventory > 15).length}</strong></div>
        <div className="admin-mini-stat"><span>Unsaved</span><strong>{changed.length}</strong></div>
      </div>
      <AdminCard>
        <AdminToolbar end={<AdminChip tone={changed.length ? 'gold' : 'neutral'}>{changed.length} unsaved</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search product or SKU…" />
          <select className="admin-select" value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter stock">
            <option value="all">All stock</option><option value="low">Low (1–15)</option><option value="out">Out of stock</option><option value="ok">Healthy (16+)</option>
          </select>
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table admin-table--inventory">
            <thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Current stock</th><th>Adjustment</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <AdminTableEmpty colSpan={6} title="No inventory rows" description="Change the search or filter." />}
              {filtered.map((product) => {
                const value = values[product.id] ?? product.inventory;
                const isDirty = value !== product.inventory;
                return (
                  <tr key={product.id}>
                    <td><div className="admin-product-cell"><SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" /><div><strong>{product.name}</strong><span>{product.size}</span></div></div></td>
                    <td><code>{product.sku}</code></td>
                    <td>{product.category}</td>
                    <td><span className={`admin-stock ${product.inventory <= 10 ? 'is-critical' : product.inventory <= 15 ? 'is-low' : ''}`}>{product.inventory}</span></td>
                    <td>
                      <div className="admin-stock-editor">
                        <button type="button" className="admin-icon-btn" onClick={() => setValues({ ...values, [product.id]: Math.max(0, value - 1) })} aria-label={`Decrease stock for ${product.name}`}><Minus size={12} /></button>
                        <input type="number" min={0} value={value} placeholder="0" aria-label={`Stock for ${product.name}`} onChange={(event) => setValues({ ...values, [product.id]: Math.max(0, Number(event.target.value) || 0) })} />
                        <button type="button" className="admin-icon-btn" onClick={() => setValues({ ...values, [product.id]: value + 1 })} aria-label={`Increase stock for ${product.name}`}><Plus size={12} /></button>
                        {isDirty && <button type="button" className="admin-icon-btn is-save" onClick={() => { updateStock(product.id, value); addToast({ tone: 'success', title: 'Stock saved', description: `${product.name} → ${value}` }); }} aria-label={`Save stock for ${product.name}`}><Check size={12} /></button>}
                      </div>
                    </td>
                    <td><AdminChip tone={product.inventory <= 10 ? 'danger' : product.inventory <= 15 ? 'gold' : 'sage'}>{product.inventory <= 0 ? 'Out' : product.inventory <= 15 ? 'Low' : 'Healthy'}</AdminChip></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AdminCard>
      <AdminCard title="Inventory note" subtitle="Demonstration boundary">
        <p className="admin-note">Stock is held in this browser. A production store needs atomic server-side stock deduction, reservation handling, restock workflows and low-stock notifications.</p>
      </AdminCard>
    </div>
  );
};

/* -------------------------------------------------------------------- reviews */
export const AdminReviewsPage = () => {
  usePageMeta({ title: 'Reviews | Glowvia Admin', description: 'Moderate demonstration reviews.', noIndex: true, path: '/admin/reviews' });
  const reviews = useAccountStore((state) => state.reviews);
  const updateReviewStatus = useAccountStore((state) => state.updateReviewStatus);
  const deleteReview = useAccountStore((state) => state.deleteReview);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const filtered = useMemo(
    () => reviews.filter((review) => (status === 'all' ? true : review.status === status)).filter((review) => `${review.customerName} ${review.productName} ${review.title} ${review.body}`.toLowerCase().includes(query.toLowerCase())),
    [reviews, status, query],
  );
  const target = reviews.find((review) => review.id === deleteId);
  const products = useCatalogStore((state) => state.products);

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Social proof"
        title={<>Reviews <em>({reviews.length})</em></>}
        description="Moderate seeded and customer-submitted demonstration reviews. All entries are clearly sample content and are not verified purchases."
      />
      <div className="admin-stats admin-stats--compact">
        <div className="admin-mini-stat"><span>Published</span><strong>{reviews.filter((review) => review.status === 'published').length}</strong></div>
        <div className="admin-mini-stat"><span>Pending</span><strong>{reviews.filter((review) => review.status === 'pending').length}</strong></div>
        <div className="admin-mini-stat"><span>Hidden</span><strong>{reviews.filter((review) => review.status === 'hidden').length}</strong></div>
        <div className="admin-mini-stat"><span>Average rating</span><strong>{(reviews.reduce((sum, review) => sum + review.rating, 0) / Math.max(1, reviews.length)).toFixed(1)}</strong></div>
        <div className="admin-mini-stat"><span>Demo label</span><strong>100%</strong></div>
      </div>
      <AdminCard>
        <AdminToolbar end={<AdminChip tone={reviews.some((review) => review.status === 'pending') ? 'gold' : 'sage'}>{reviews.filter((review) => review.status === 'pending').length} pending</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search reviewer, product or text…" />
          <select className="admin-select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter reviews by status">
            <option value="all">All statuses</option><option value="published">Published</option><option value="pending">Pending</option><option value="hidden">Hidden</option>
          </select>
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table admin-table--reviews">
            <thead><tr><th>Review</th><th>Product</th><th>Rating</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <AdminTableEmpty colSpan={6} title="No reviews match." description="Change the filters or wait for a demo review." />}
              {filtered.map((review) => (
                <tr key={review.id}>
                  <td>
                    <div className="admin-review-cell">
                      <strong>{review.title}</strong>
                      <span>{review.body}</span>
                      <em>{review.customerName} · Demo content</em>
                    </div>
                  </td>
                  <td>{(() => { const product = products.find((entry) => entry.id === review.productId); return product ? <Link to={`/product/${product.slug}`} className="admin-table-sub">{review.productName}</Link> : <span className="admin-table-sub">{review.productName}</span>; })()}</td>
                  <td><Stars rating={review.rating} showValue={false} size={12} /></td>
                  <td>{formatDate(review.createdAt)}</td>
                  <td><AdminChip tone={review.status === 'published' ? 'sage' : review.status === 'pending' ? 'gold' : 'neutral'}>{review.status}</AdminChip></td>
                  <td>
                    <div className="admin-row-actions">
                      {review.status !== 'published' && <button type="button" className="admin-icon-btn" title="Publish" onClick={() => { updateReviewStatus(review.id, 'published'); addToast({ tone: 'success', title: 'Review published (demo)' }); }} aria-label="Publish review"><Check size={14} /></button>}
                      {review.status !== 'hidden' && <button type="button" className="admin-icon-btn" title="Hide" onClick={() => { updateReviewStatus(review.id, 'hidden'); addToast({ tone: 'info', title: 'Review hidden' }); }} aria-label="Hide review"><X size={14} /></button>}
                      <button type="button" className="admin-icon-btn is-danger" title="Delete" onClick={() => setDeleteId(review.id)} aria-label="Delete review"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
      <ConfirmDialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) { deleteReview(deleteId); addToast({ tone: 'info', title: 'Review deleted' }); } }} title="Delete this review?" description={`${target?.title ?? 'This review'} will be permanently removed from the demo state.`} confirmLabel="Delete review" destructive />
    </div>
  );
};
