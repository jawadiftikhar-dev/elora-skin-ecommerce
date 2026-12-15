import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ClipboardList,
  Package,
  Plus,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import {
  averageOrderValue,
  getLowStockProducts,
  getRecentActivity,
  getSalesSeries,
  getTopProducts,
  ordersByStatus,
  totalRevenue,
} from '../../utils/analytics';
import { formatDate, formatPrice, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { AdminCard, AdminEmpty, AdminNote, AdminPageHeader, AdminStat, AdminTableEmpty } from '../../components/admin/AdminUI';
import { Badge } from '../../components/ui/ProductBits';
import { SmartImage } from '../../components/ui/SmartImage';

const statusColors: Record<string, string> = {
  pending: '#c6ae83',
  confirmed: '#a6b49c',
  processing: '#7e9276',
  packed: '#5f7660',
  shipped: '#3f5848',
  delivered: '#20302a',
  cancelled: '#a56f66',
  'return-requested': '#d7bab4',
  returned: '#8a8a82',
};

export const AdminDashboardPage = () => {
  usePageMeta({ title: 'Admin Dashboard | Glowvia Studio', description: 'Demonstration admin dashboard for Glowvia Skin.', noIndex: true, path: '/admin' });
  const orders = useAccountStore((state) => state.orders);
  const customers = useAccountStore((state) => state.customers);
  const reviews = useAccountStore((state) => state.reviews);
  const products = useCatalogStore((state) => state.products);
  const series = getSalesSeries(orders, 30);
  const revenue = totalRevenue(orders);
  const aov = averageOrderValue(orders);
  const statuses = ordersByStatus(orders);
  const top = getTopProducts(orders, 5);
  const lowStock = getLowStockProducts(products).slice(0, 5);
  const activity = getRecentActivity(orders, 6);
  const recent = [...orders].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 7);
  const customerCount = customers.filter((customer) => customer.role === 'customer').length;
  const pendingReviews = reviews.filter((review) => review.status === 'pending').length;

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Dashboard · demonstration data"
        title={<>The studio at a <em>glance.</em></>}
        description="A local demonstration of the operations surface. KPIs, charts and recent activity are derived from seeded demo orders and catalogue data."
        actions={
          <>
            <Link to="/admin/products/create" className="admin-btn admin-btn--primary"><Plus size={15} /> New product</Link>
            <Link to="/" className="admin-btn"><ArrowUpRight size={15} /> Storefront</Link>
          </>
        }
      />
      <AdminNote tone="warning">
        <AlertTriangle size={15} /> All numbers are demonstration data stored in this browser. Do not present them as real sales, customer or traffic performance.
      </AdminNote>

      <div className="admin-stats">
        <AdminStat label="Total revenue" value={formatPrice(revenue)} meta={<><TrendingUp size={12} /> Excludes cancelled demo orders</>} icon={<TrendingUp size={18} />} tone="forest" />
        <AdminStat label="Total orders" value={orders.length} meta={<><ClipboardList size={12} /> {orders.filter((order) => order.status === 'pending').length} awaiting action</>} icon={<ClipboardList size={18} />} />
        <AdminStat label="Customers" value={customerCount} meta={<><Users size={12} /> Demo customer records</>} icon={<Users size={18} />} tone="sage" />
        <AdminStat label="Products" value={products.length} meta={<><Boxes size={12} /> {lowStock.length} low-stock alerts</>} icon={<ShoppingBag size={18} />} tone="gold" />
        <AdminStat label="Average order value" value={formatPrice(aov)} meta={<><Package size={12} /> Across realised demo orders</>} icon={<Package size={18} />} tone="blush" />
      </div>

      <div className="admin-grid admin-grid--dashboard">
        <AdminCard
          title="Revenue, last 30 days"
          subtitle="Seeded demo orders, excluding cancellations"
          className="admin-card--chart"
          action={<Link to="/admin/analytics" className="admin-text-btn">Full analytics <ArrowRight size={12} /></Link>}
        >
          <div className="admin-chart">
            <ResponsiveContainer width="100%" height={290}>
              <AreaChart data={series} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--sage-deep)" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="var(--sage-deep)" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--chart-grid)" vertical={false} strokeDasharray="2 4" />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'var(--ink-3)' }} axisLine={false} tickLine={false} interval={4} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--ink-3)' }} axisLine={false} tickLine={false} tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`} />
                <Tooltip
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 0, fontSize: 11, color: 'var(--ink)' }}
                  formatter={(value) => [formatPrice(Number(value)), 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--sage-deep)" strokeWidth={1.6} fill="url(#revenueFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AdminCard>

        <AdminCard title="Order status" subtitle="Current demo distribution">
          <div className="admin-donut">
            <ResponsiveContainer width="100%" height={185}>
              <PieChart>
                <Pie data={statuses} dataKey="count" nameKey="status" innerRadius={52} outerRadius={78} paddingAngle={2} stroke="none">
                  {statuses.map((entry) => <Cell key={entry.status} fill={statusColors[entry.status] ?? '#b9b5ac'} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 0, fontSize: 11 }} formatter={(value, name) => [value, orderStatusLabel(String(name) as never)]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="admin-legend">
              {statuses.map((entry) => (
                <span key={entry.status}><i style={{ background: statusColors[entry.status] }} /> {orderStatusLabel(entry.status as never)} <em>{entry.count}</em></span>
              ))}
            </div>
          </div>
        </AdminCard>
      </div>

      <div className="admin-grid admin-grid--dashboard-2">
        <AdminCard title="Top-selling formulas" subtitle="By demo order revenue" action={<Link to="/admin/products" className="admin-text-btn">Products <ArrowRight size={12} /></Link>}>
          {top.length === 0 ? (
            <AdminEmpty title="No sales yet" description="Place a demo order to populate this table." />
          ) : (
            <div className="admin-product-rank">
              {top.map((item, index) => (
                <Link to={`/product/${item.slug}`} className="admin-product-rank__row" key={item.name}>
                  <span className="admin-product-rank__index">{String(index + 1).padStart(2, '0')}</span>
                  <SmartImage src={item.image} alt="" aspect="1 / 1" />
                  <div><strong>{item.name}</strong><span>{item.quantity} sold · {formatPrice(item.revenue)}</span></div>
                  <div className="admin-product-rank__bar"><span style={{ width: `${(item.revenue / (top[0]?.revenue || 1)) * 100}%` }} /></div>
                </Link>
              ))}
            </div>
          )}
        </AdminCard>

        <AdminCard title="Low stock" subtitle="≤ 15 units in demo inventory" action={<Link to="/admin/inventory" className="admin-text-btn">Inventory <ArrowRight size={12} /></Link>}>
          {lowStock.length === 0 ? <AdminEmpty title="Stock is comfortable" description="No catalogue item is at or below the demo threshold." /> : (
            <div className="admin-low-stock">
              {lowStock.map((product) => (
                <Link to={`/admin/products/${product.id}/edit`} key={product.id} className="admin-low-stock__row">
                  <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                  <div><strong>{product.name}</strong><span>{product.sku}</span></div>
                  <span className={`admin-stock ${product.inventory < 10 ? 'is-critical' : ''}`}>{product.inventory} left</span>
                </Link>
              ))}
            </div>
          )}
        </AdminCard>
      </div>

      <div className="admin-grid admin-grid--dashboard-2">
        <AdminCard title="Recent orders" subtitle="Latest demonstration orders" action={<Link to="/admin/orders" className="admin-text-btn">All orders <ArrowRight size={12} /></Link>}>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {recent.length === 0 && <AdminTableEmpty colSpan={5} title="No orders" description="Demo orders will appear here." />}
                {recent.map((order) => (
                  <tr key={order.id}>
                    <td><Link to={`/admin/orders/${order.id}`} className="admin-link">{order.reference}</Link></td>
                    <td>{order.customerName}</td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{formatPrice(order.total)}</td>
                    <td><Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminCard>

        <AdminCard title="Activity" subtitle="Latest demo order events" action={pendingReviews > 0 ? <Link to="/admin/reviews" className="admin-text-btn">{pendingReviews} review{pendingReviews === 1 ? '' : 's'} pending</Link> : undefined}>
          {activity.length === 0 ? <AdminEmpty title="No activity" description="Order events will appear here." /> : (
            <ol className="admin-activity">
              {activity.map((event) => (
                <li key={`${event.reference}-${event.at}`}>
                  <span className={`admin-activity__dot admin-activity__dot--${orderStatusTone(event.status as never)}`} aria-hidden="true" />
                  <div>
                    <p>{event.note}</p>
                    <span>{event.reference} · {event.customer} · {formatDate(event.at)}</span>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </AdminCard>
      </div>

      <AdminCard className="admin-card--flush">
        <div className="admin-dashboard-foot">
          <div><strong>{products.filter((product) => product.status === 'draft').length} draft products</strong><span>Review and publish before a demo launch.</span></div>
          <div><strong>{orders.filter((order) => order.status === 'pending').length} pending orders</strong><span>Confirm or cancel from the order detail view.</span></div>
          <div><strong>{pendingReviews} reviews pending</strong><span>Moderation is a frontend demo.</span></div>
          <Link to="/admin/settings" className="admin-btn">Store settings <ArrowRight size={14} /></Link>
        </div>
      </AdminCard>
    </div>
  );
};
