import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MapPin, Package, Receipt, Sparkles, User } from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useShopStore } from '../../stores/useShopStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { formatDate, formatPrice, orderStatusLabel, orderStatusTone } from '../../utils/format';
import { Badge } from '../../components/ui/ProductBits';
import { EmptyState } from '../../components/ui/Editorial';

export const AccountOverviewPage = () => {
  usePageMeta({ title: 'My Account | Glowvia Skin', description: 'Your Glowvia Skin demonstration account overview.', noIndex: true, path: '/account' });
  const session = useAccountStore((state) => state.session)!;
  const customers = useAccountStore((state) => state.customers);
  const orders = useAccountStore((state) => state.orders);
  const addresses = useAccountStore((state) => state.addresses);
  const returns = useAccountStore((state) => state.returns);
  const wishlist = useShopStore((state) => state.wishlist);
  const products = useCatalogStore((state) => state.products);
  const customer = customers.find((entry) => entry.id === session.customerId);
  const myOrders = orders.filter((order) => order.customerId === session.customerId);
  const recent = [...myOrders].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 3);
  const myAddresses = addresses.filter((address) => address.customerId === session.customerId);
  const myReturns = returns.filter((request) => request.customerId === session.customerId);
  const activity = myOrders
    .flatMap((order) => order.timeline.map((event) => ({ ...event, order })))
    .sort((a, b) => +new Date(b.at) - +new Date(a.at))
    .slice(0, 5);

  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">My account · demo</p>
          <h1>Good to see you, <em>{session.name.split(' ')[0]}.</em></h1>
          <p>Your orders, addresses and preferences live in this browser. Manage the demonstration without leaving your account.</p>
        </div>
        <Link to="/shop" className="btn btn--solid">Shop the catalogue <ArrowRight size={15} /></Link>
      </header>

      {session.role === 'admin' && (
        <div className="account-note">
          <Sparkles size={16} />
          <p>You are signed in with the demo admin account. <Link to="/admin">Open the admin dashboard</Link> to manage products, orders and content.</p>
        </div>
      )}

      <div className="account-stats">
        <div className="account-stat">
          <span>Total orders</span>
          <strong>{myOrders.length}</strong>
          <small>{myOrders.filter((order) => order.status === 'delivered').length} delivered</small>
        </div>
        <div className="account-stat">
          <span>Lifetime spend</span>
          <strong>{formatPrice(myOrders.filter((order) => order.status !== 'cancelled').reduce((sum, order) => sum + order.total, 0))}</strong>
          <small>Demo totals in PKR</small>
        </div>
        <div className="account-stat">
          <span>Wishlist</span>
          <strong>{wishlist.length}</strong>
          <small><Link to="/wishlist">View saved formulas</Link></small>
        </div>
        <div className="account-stat">
          <span>Addresses</span>
          <strong>{myAddresses.length}</strong>
          <small>{myReturns.length} return request{myReturns.length === 1 ? '' : 's'}</small>
        </div>
      </div>

      <div className="account-columns">
        <section className="account-card">
          <div className="account-card__head">
            <div><p className="eyebrow">Recent orders</p><h2>Your last few parcels.</h2></div>
            <Link to="/account/orders" className="text-link">All orders <ArrowRight size={13} /></Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState compact icon={<Package size={22} />} title="No orders yet." description="Your demonstration orders will appear here after checkout." action={{ label: 'Start shopping', to: '/shop' }} />
          ) : (
            <div className="account-order-list">
              {recent.map((order) => (
                <Link key={order.id} to={`/account/orders/${order.id}`} className="account-order-row">
                  <div>
                    <span>{order.reference}</span>
                    <strong>{order.items.map((item) => item.name).join(', ')}</strong>
                    <em>{formatDate(order.createdAt)} · {order.items.reduce((sum, item) => sum + item.quantity, 0)} items</em>
                  </div>
                  <span>{formatPrice(order.total)}</span>
                  <Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge>
                  <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          )}
        </section>

        <aside className="account-card account-card--profile">
          <div className="account-card__head">
            <div><p className="eyebrow">Account</p><h2>Your details.</h2></div>
            <Link to="/account/profile" className="text-link">Edit</Link>
          </div>
          <dl>
            <div><dt>Name</dt><dd>{customer?.name}</dd></div>
            <div><dt>Email</dt><dd>{customer?.email}</dd></div>
            <div><dt>Phone</dt><dd>{customer?.phone}</dd></div>
            <div><dt>City</dt><dd>{customer?.city}</dd></div>
            <div><dt>Joined</dt><dd>{customer ? formatDate(customer.joinedAt) : '—'}</dd></div>
            <div><dt>Role</dt><dd>Demo {session.role}</dd></div>
          </dl>
          <div className="account-quick-links">
            <Link to="/account/addresses"><MapPin size={14} /> Manage addresses</Link>
            <Link to="/account/security"><User size={14} /> Security & sessions</Link>
            <Link to="/account/support"><Heart size={14} /> Contact support</Link>
          </div>
        </aside>
      </div>

      <div className="account-columns account-columns--reverse">
        <section className="account-card">
          <div className="account-card__head">
            <div><p className="eyebrow">Quick actions</p><h2>What next.</h2></div>
          </div>
          <div className="quick-actions">
            <Link to="/account/orders"><Receipt size={18} /><span>View orders<em>Track and review purchases</em></span><ArrowRight size={14} /></Link>
            <Link to="/wishlist"><Heart size={18} /><span>Wishlist<em>{wishlist.length} saved formula{wishlist.length === 1 ? '' : 's'}</em></span><ArrowRight size={14} /></Link>
            <Link to="/account/returns"><Package size={18} /><span>Returns<em>Request a demo return</em></span><ArrowRight size={14} /></Link>
            <Link to="/account/settings"><User size={18} /><span>Preferences<em>Theme and notifications</em></span><ArrowRight size={14} /></Link>
          </div>
        </section>

        <section className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Account activity</p><h2>Recent events.</h2></div></div>
          {activity.length === 0 ? (
            <p className="account-muted">No activity yet. Placing a demo order will add the first event.</p>
          ) : (
            <ul className="account-activity">
              {activity.map((event) => (
                <li key={`${event.order.id}-${event.at}`}>
                  <span className="account-activity__dot" aria-hidden="true" />
                  <div>
                    <p>{event.note}</p>
                    <span>{event.order.reference} · {formatDate(event.at)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <p className="account-muted" style={{ marginTop: '1rem' }}>{products.length} formulas are currently in the demonstration catalogue.</p>
        </section>
      </div>
    </div>
  );
};
