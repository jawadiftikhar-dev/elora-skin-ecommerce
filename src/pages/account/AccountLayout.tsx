import { NavLink, Outlet, useLocation, useNavigate, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  ClipboardList,
  Heart,
  Home,
  LifeBuoy,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  PackageSearch,
  Settings,
  ShieldCheck,
  User,
  Wallet,
  RotateCcw,
} from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { Breadcrumbs } from '../../components/ui/Editorial';
import { Badge } from '../../components/ui/ProductBits';
import { initials } from '../../utils/format';

const nav = [
  { to: '/account', label: 'Overview', icon: Home, end: true },
  { to: '/account/orders', label: 'Orders', icon: ClipboardList },
  { to: '/account/track-order', label: 'Track order', icon: PackageSearch },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/payment-methods', label: 'Payment methods', icon: Wallet },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/reviews', label: 'Reviews', icon: MessageSquare },
  { to: '/account/profile', label: 'Profile', icon: User },
  { to: '/account/security', label: 'Security', icon: Lock },
  { to: '/account/returns', label: 'Returns', icon: RotateCcw },
  { to: '/account/support', label: 'Support', icon: LifeBuoy },
  { to: '/account/settings', label: 'Settings', icon: Settings },
];

export const RequireAuth = ({ role }: { role?: 'admin' | 'customer' }) => {
  const session = useAccountStore((state) => state.session);
  const location = useLocation();
  const logout = useAccountStore((state) => state.logout);
  const navigate = useNavigate();

  if (!session) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (role && session.role !== role) {
    return (
      <div className="container section">
        <div className="empty-state">
          <span className="empty-state__icon"><ShieldCheck size={26} /></span>
          <h1>This area needs a different demo role.</h1>
          <p>
            You are signed in as a {session.role}. The admin dashboard requires the demo admin account. Sign out and use the admin credentials shown on the login page.
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn btn--solid" onClick={() => { logout(); navigate('/login?redirect=/admin'); }}>Switch demo account</button>
            <NavLink to="/account" className="btn btn--outline">Go to my account</NavLink>
          </div>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

export const AccountLayout = () => {
  const session = useAccountStore((state) => state.session);
  const customers = useAccountStore((state) => state.customers);
  const orders = useAccountStore((state) => state.orders);
  const logout = useAccountStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const customer = customers.find((entry) => entry.id === session?.customerId);
  const activeLabel = nav.find((item) => (item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)))?.label ?? 'Account';

  if (!session) return <Navigate to="/login" replace />;

  return (
    <div className="account-shell">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Account', to: '/account' }, ...(activeLabel !== 'Overview' ? [{ label: activeLabel }] : [])]} />
        <div className="account-grid">
          <aside className="account-sidebar">
            <div className="account-sidebar__identity">
              <span className="account-avatar">{initials(customer?.name ?? session.name)}</span>
              <div>
                <strong>{customer?.name ?? session.name}</strong>
                <span>{session.email}</span>
                <Badge tone="sage">Demo {session.role}</Badge>
              </div>
            </div>
            <nav className="account-nav" aria-label="Account navigation">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                    <Icon size={16} />
                    <span>{item.label}</span>
                    {item.label === 'Orders' && <em>{orders.filter((order) => order.customerId === customer?.id).length}</em>}
                    <ArrowRight size={13} className="account-nav__arrow" />
                  </NavLink>
                );
              })}
            </nav>
            <div className="account-sidebar__foot">
              {session.role === 'admin' && (
                <NavLink to="/admin" className="btn btn--outline btn--small btn--full">Admin dashboard</NavLink>
              )}
              <button type="button" className="btn btn--ghost btn--small" onClick={() => { logout(); navigate('/'); }}>
                <LogOut size={14} /> Sign out
              </button>
              <p>Session is a demonstration only. Manage or clear it from settings.</p>
            </div>
          </aside>

          <div className="account-main">
            <div className="account-mobile-identity">
              <div>
                <span className="account-avatar">{initials(customer?.name ?? session.name)}</span>
                <div>
                  <strong>{customer?.name ?? session.name}</strong>
                  <span>{session.email}</span>
                </div>
              </div>
              <button type="button" className="text-link" onClick={() => { logout(); navigate('/'); }}>Sign out</button>
            </div>
            <nav className="account-mobile-nav" aria-label="Account navigation">
              {nav.map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'is-active' : '')}>{item.label}</NavLink>)}
            </nav>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};
