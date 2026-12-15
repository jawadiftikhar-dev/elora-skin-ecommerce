import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, Eye, EyeOff, Mail, Megaphone, Percent, Save, Ticket } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { getCategoryRevenue, getCityRevenue, getRecentActivity, getSalesSeries, getTopProducts, ordersByStatus, totalRevenue } from '../../utils/analytics';
import { formatDate, formatPrice, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { AdminCard, AdminChip, AdminNote, AdminPageHeader, AdminStat } from '../../components/admin/AdminUI';
import { FormField } from '../../components/ui/FormBits';

export const AdminMarketingPage = () => {
  usePageMeta({ title: 'Marketing | Glowvia Admin', description: 'Manage demonstration campaign content.', noIndex: true, path: '/admin/marketing' });
  const banners = useCatalogStore((state) => state.banners);
  const settings = useCatalogStore((state) => state.settings);
  const collections = useCatalogStore((state) => state.collections);
  const guides = useCatalogStore((state) => state.guides);
  const coupons = useCatalogStore((state) => state.coupons);
  const updateBanner = useCatalogStore((state) => state.updateBanner);
  const updateSettings = useCatalogStore((state) => state.updateSettings);
  const addToast = useUIStore((state) => state.addToast);
  const [messages, setMessages] = useState(settings.announcementMessages.join('\n'));
  const activeBanners = banners.filter((banner) => banner.active !== false);

  const saveAnnouncements = () => {
    const next = messages.split('\n').map((line) => line.trim()).filter(Boolean);
    if (next.length === 0) { addToast({ tone: 'error', title: 'Add at least one announcement.' }); return; }
    updateSettings({ announcementMessages: next });
    addToast({ tone: 'success', title: 'Announcements saved', description: `${next.length} message${next.length === 1 ? '' : 's'} will rotate in the storefront.` });
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Marketing & content"
        title={<>The studio's <em>voice.</em></>}
        description="Campaign visuals, announcement copy and merchandising surfaces. No email or advertising service is connected in this demonstration."
        actions={<Link to="/admin/banners" className="admin-btn admin-btn--primary"><Megaphone size={15} /> Manage banners</Link>}
      />
      <div className="admin-stats admin-stats--compact">
        <div className="admin-mini-stat"><span>Active banners</span><strong>{activeBanners.length}/{banners.length}</strong></div>
        <div className="admin-mini-stat"><span>Live collections</span><strong>{collections.length}</strong></div>
        <div className="admin-mini-stat"><span>Skin studies</span><strong>{guides.length}</strong></div>
        <div className="admin-mini-stat"><span>Active coupons</span><strong>{coupons.filter((coupon) => coupon.active).length}</strong></div>
        <div className="admin-mini-stat"><span>Email service</span><strong>Off</strong></div>
      </div>

      <AdminNote tone="warning">Campaign copy and imagery are clearly demonstration content. The newsletter form does not transmit data. No open-rate, click-rate or subscriber metrics are shown because none are tracked.</AdminNote>

      <div className="admin-grid admin-grid--dashboard">
        <AdminCard title="Announcement bar" subtitle="Rotates in the storefront masthead" action={<AdminChip>{settings.announcementMessages.length} live</AdminChip>}>
          <div className="admin-announcement-preview">{settings.announcementMessages[0]}</div>
          <FormField label="Messages" htmlFor="marketing-messages" hint="One per line"><textarea id="marketing-messages" rows={5} value={messages} onChange={(event) => setMessages(event.target.value)}  placeholder="Add one announcement per line ? delivery, campaign or offer copy." /></FormField>
          <button type="button" className="admin-btn admin-btn--primary" style={{ marginTop: '0.7rem' }} onClick={saveAnnouncements}><Save size={14} /> Save announcements</button>
          <p className="admin-note">Copy is real HTML text, so it remains selectable, responsive and accessible.</p>
        </AdminCard>

        <AdminCard title="Campaign placements" subtitle="Banner concept coverage">
          <div className="admin-banner-placement-list">
            {banners.map((banner) => (
              <div className="admin-banner-placement" key={banner.id}>
                <div>
                  <strong>{banner.name}</strong>
                  <span>{banner.placement.join(' · ')}</span>
                </div>
                <button type="button" className="admin-icon-btn" title={banner.active === false ? 'Show banner' : 'Hide banner'} onClick={() => { updateBanner(banner.id, { active: banner.active === false }); addToast({ tone: 'success', title: `Banner ${banner.active === false ? 'shown' : 'hidden'}` }); }}>
                  {banner.active === false ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <AdminChip tone={banner.active === false ? 'neutral' : 'sage'}>{banner.active === false ? 'Hidden' : 'Live'}</AdminChip>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>

      <div className="admin-grid admin-grid--dashboard-2">
        <AdminCard title="Newsletter" subtitle="Demonstration signup surface">
          <div className="admin-marketing-placeholder">
            <Mail size={22} />
            <div>
              <h3>A slower note on skin, once a month.</h3>
              <p>The storefront form validates an email and shows a success state. It does not send or persist the address. Connect a compliant email provider, consent records and a real unsubscribe flow before launch.</p>
            </div>
          </div>
          <div className="admin-marketing-actions">
            <Link to="/" className="admin-btn">Preview on homepage <ArrowRight size={13} /></Link>
            <AdminChip tone="gold">No provider connected</AdminChip>
          </div>
        </AdminCard>
        <AdminCard title="Offers" subtitle="Codes and seasonal edits">
          <div className="admin-quick-management">
            <Link to="/admin/coupons"><Ticket size={16} /><span>Coupons<em>{coupons.length} codes</em></span><ArrowRight size={13} /></Link>
            <Link to="/admin/discounts"><Percent size={16} /><span>Discount rules<em>Manage campaign windows</em></span><ArrowRight size={13} /></Link>
            <Link to="/admin/collections"><Megaphone size={16} /><span>Collections<em>{collections.length} curated edits</em></span><ArrowRight size={13} /></Link>
          </div>
        </AdminCard>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ analytics */
export const AdminAnalyticsPage = () => {
  usePageMeta({ title: 'Analytics | Glowvia Admin', description: 'Demonstration store analytics.', noIndex: true, path: '/admin/analytics' });
  const orders = useAccountStore((state) => state.orders);
  const customers = useAccountStore((state) => state.customers);
  const products = useCatalogStore((state) => state.products);
  const [range, setRange] = useState(30);
  const latest = orders.length ? new Date(Math.max(...orders.map((order) => new Date(order.createdAt).getTime()))) : new Date();
  const cutoff = new Date(latest);
  cutoff.setDate(cutoff.getDate() - (range - 1));
  const rangedOrders = orders.filter((order) => new Date(order.createdAt) >= cutoff);
  const series = getSalesSeries(orders, range);
  const categories = getCategoryRevenue(rangedOrders, products);
  const cities = getCityRevenue(rangedOrders);
  const statuses = ordersByStatus(rangedOrders);
  const top = getTopProducts(rangedOrders, 6);
  const revenue = totalRevenue(rangedOrders);
  const aov = rangedOrders.filter((order) => order.status !== 'cancelled').length ? Math.round(revenue / rangedOrders.filter((order) => order.status !== 'cancelled').length) : 0;
  const customerCount = customers.filter((customer) => customer.role === 'customer').length;
  const statusColors: Record<string, string> = { pending: '#c6ae83', confirmed: '#a6b49c', processing: '#7e9276', packed: '#5f7660', shipped: '#3f5848', delivered: '#20302a', cancelled: '#a56f66', 'return-requested': '#d7bab4', returned: '#8a8a82' };
  const categoryLabels: Record<string, string> = Object.fromEntries(useCatalogStore.getState().categories.map((category) => [category.slug, category.name]));

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Analytics · seeded demo data"
        title={<>What the demo <em>shows.</em></>}
        description="Orders, revenue, category mix and city distribution from the local demonstration dataset. Traffic and conversion are not tracked."
        actions={<select className="admin-select" value={range} onChange={(event) => setRange(Number(event.target.value))} aria-label="Date range"><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option></select>}
      />
      <AdminNote tone="warning">This is not business intelligence. Numbers come from seeded demonstration orders and are not suitable for investor, financial or performance reporting.</AdminNote>
      <div className="admin-stats">
        <AdminStat label="Revenue in range" value={formatPrice(revenue)} meta="Excludes cancelled orders" />
        <AdminStat label="Orders in range" value={rangedOrders.length} meta={`${rangedOrders.filter((order) => order.status === 'delivered').length} delivered`} tone="sage" />
        <AdminStat label="Average order value" value={formatPrice(aov)} meta="Demo only" tone="gold" />
        <AdminStat label="Customers recorded" value={customerCount} meta="Including guest checkout records" tone="blush" />
        <AdminStat label="Catalogue size" value={products.length} meta={`${products.filter((product) => product.inventory <= 15).length} low-stock items`} />
      </div>

      <AdminCard title="Revenue" subtitle={`Daily realisations across the last ${range} days (demo)`}>
        <div className="admin-chart">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={series} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--sage-deep)" stopOpacity={0.34} />
                  <stop offset="100%" stopColor="var(--sage-deep)" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--chart-grid)" vertical={false} strokeDasharray="2 4" />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'var(--ink-3)' }} axisLine={false} tickLine={false} interval={Math.max(0, Math.floor(range / 8))} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--ink-3)' }} axisLine={false} tickLine={false} tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 0, fontSize: 11 }} formatter={(value) => [formatPrice(Number(value)), 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="var(--sage-deep)" strokeWidth={1.6} fill="url(#analyticsFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </AdminCard>

      <div className="admin-grid admin-grid--dashboard-2">
        <AdminCard title="Revenue by category" subtitle="Based on demo line items">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categories.map((entry) => ({ ...entry, name: categoryLabels[entry.category] ?? entry.category }))} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid stroke="var(--chart-grid)" horizontal={false} strokeDasharray="2 4" />
              <XAxis type="number" tick={{ fontSize: 10, fill: 'var(--ink-3)' }} axisLine={false} tickLine={false} tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'var(--ink-2)' }} axisLine={false} tickLine={false} width={90} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 0, fontSize: 11 }} formatter={(value) => [formatPrice(Number(value)), 'Revenue']} />
              <Bar dataKey="revenue" fill="var(--sage-deep)" radius={[0, 2, 2, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </AdminCard>

        <AdminCard title="Order status" subtitle="Range distribution">
          <div className="admin-donut">
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie data={statuses} dataKey="count" nameKey="status" innerRadius={52} outerRadius={80} paddingAngle={2} stroke="none">
                  {statuses.map((entry) => <Cell key={entry.status} fill={statusColors[entry.status] ?? '#b9b5ac'} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 0, fontSize: 11 }} formatter={(value, name) => [value, orderStatusLabel(String(name) as never)]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="admin-legend">
              {statuses.map((entry) => <span key={entry.status}><i style={{ background: statusColors[entry.status] }} /> {orderStatusLabel(entry.status as never)} <em>{entry.count}</em></span>)}
            </div>
          </div>
        </AdminCard>
      </div>

      <div className="admin-grid admin-grid--dashboard-2">
        <AdminCard title="Cities" subtitle="Demo revenue by delivery city">
          <div className="admin-bar-list">
            {cities.map((entry) => (
              <div className="admin-bar-row" key={entry.city}>
                <span>{entry.city}</span>
                <div><span style={{ width: `${(entry.revenue / (cities[0]?.revenue || 1)) * 100}%` }} /></div>
                <strong>{formatPrice(entry.revenue)}</strong>
              </div>
            ))}
          </div>
        </AdminCard>
        <AdminCard title="Top formulas" subtitle="Revenue in the selected range">
          <div className="admin-product-rank admin-product-rank--compact">
            {top.map((item, index) => (
              <div className="admin-product-rank__row" key={item.name}>
                <span className="admin-product-rank__index">{String(index + 1).padStart(2, '0')}</span>
                <div><strong>{item.name}</strong><span>{item.quantity} units · {formatPrice(item.revenue)}</span></div>
              </div>
            ))}
          </div>
          <AdminNote>Traffic sources, sessions, conversion rate and acquisition cost are intentionally not shown: this frontend does not collect analytics.</AdminNote>
        </AdminCard>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------- reports */
const downloadCsv = (filename: string, rows: Array<Array<string | number>>) => {
  const escape = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;
  const csv = rows.map((row) => row.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const AdminReportsPage = () => {
  usePageMeta({ title: 'Reports | Glowvia Admin', description: 'Export demonstration reports.', noIndex: true, path: '/admin/reports' });
  const orders = useAccountStore((state) => state.orders);
  const products = useCatalogStore((state) => state.products);
  const coupons = useCatalogStore((state) => state.coupons);
  const addToast = useUIStore((state) => state.addToast);
  const categories = getCategoryRevenue(orders, products);
  const categoryLabels: Record<string, string> = Object.fromEntries(useCatalogStore.getState().categories.map((category) => [category.slug, category.name]));

  const exportOrders = () => {
    downloadCsv('glowvia-demo-orders.csv', [
      ['Reference', 'Date', 'Customer', 'Email', 'City', 'Items', 'Subtotal', 'Discount', 'Shipping', 'Total', 'Payment', 'Status'],
      ...orders.map((order) => [order.reference, order.createdAt.slice(0, 10), order.customerName, order.customerEmail, order.shippingAddress.city, order.items.reduce((sum, item) => sum + item.quantity, 0), order.subtotal, order.discount, order.shipping + order.codFee, order.total, order.paymentMethod, order.status]),
    ]);
    addToast({ tone: 'success', title: 'Orders CSV exported', description: 'This file contains demonstration data only.' });
  };

  const exportInventory = () => {
    downloadCsv('glowvia-demo-inventory.csv', [
      ['SKU', 'Product', 'Category', 'House', 'Size', 'Price', 'Inventory', 'Status'],
      ...products.map((product) => [product.sku, product.name, product.category, product.brandSlug, product.size, product.price, product.inventory, product.status]),
    ]);
    addToast({ tone: 'success', title: 'Inventory CSV exported' });
  };

  const exportCoupons = () => {
    downloadCsv('glowvia-demo-coupons.csv', [
      ['Code', 'Description', 'Type', 'Value', 'Minimum', 'Active', 'Expires', 'Used', 'Limit'],
      ...coupons.map((coupon) => [coupon.code, coupon.description, coupon.type, coupon.value, coupon.minimumSubtotal, coupon.active ? 'yes' : 'no', coupon.expiresAt, coupon.used, coupon.usageLimit]),
    ]);
    addToast({ tone: 'success', title: 'Coupons CSV exported' });
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Reports"
        title={<>The <em>paper trail.</em></>}
        description="Download CSV snapshots of demonstration orders, inventory and coupons. Files are generated in the browser; no server export is involved."
      />
      <AdminNote tone="warning">CSV exports contain seeded demo data only. Do not use them for accounting or regulatory reporting.</AdminNote>
      <div className="admin-report-actions">
        <AdminCard title="Orders" subtitle={`${orders.length} demonstration orders`}>
          <p>Reference, date, customer, city, item count, subtotal, discount, delivery, total, payment and status.</p>
          <button type="button" className="admin-btn admin-btn--primary" onClick={exportOrders}>Export orders CSV</button>
        </AdminCard>
        <AdminCard title="Inventory" subtitle={`${products.length} catalogue items`}>
          <p>SKU, name, category, house, size, price, stock and publication status. Use this as a starting point for a stocktake.</p>
          <button type="button" className="admin-btn" onClick={exportInventory}>Export inventory CSV</button>
        </AdminCard>
        <AdminCard title="Coupons" subtitle={`${coupons.length} codes`}>
          <p>All coupon codes, types, thresholds, expiry, usage and active state. No customer or payment data.</p>
          <button type="button" className="admin-btn" onClick={exportCoupons}>Export coupons CSV</button>
        </AdminCard>
      </div>

      <AdminCard title="Sales by category" subtitle="Aggregated from demonstration line items">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Category</th><th>Revenue</th><th>Share</th><th>Formulas</th></tr></thead>
            <tbody>
              {categories.map((entry) => {
                const total = categories.reduce((sum, item) => sum + item.revenue, 0) || 1;
                return (
                  <tr key={entry.category}>
                    <td>{categoryLabels[entry.category] ?? entry.category}</td>
                    <td>{formatPrice(entry.revenue)}</td>
                    <td><div className="admin-share-bar"><span style={{ width: `${(entry.revenue / total) * 100}%` }} /></div>{((entry.revenue / total) * 100).toFixed(1)}%</td>
                    <td>{products.filter((product) => product.category === entry.category).length}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <AdminCard title="Recent activity log" subtitle="Latest demo events">
        <div className="admin-activity admin-activity--wide">
          {getRecentActivity(orders, 10).map((event) => (
            <div key={`${event.reference}-${event.at}`}>
              <span className={`admin-activity__dot admin-activity__dot--${orderStatusTone(event.status as never)}`} aria-hidden="true" />
              <div><p>{event.note}</p><span>{event.reference} · {event.customer} · {formatDate(event.at)} · {orderStatusLabel(event.status)}</span></div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
};
