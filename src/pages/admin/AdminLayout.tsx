import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Boxes,
  ChevronRight,
  ClipboardList,
  Eye,
  FileSpreadsheet,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Sun,
  Tags,
  Ticket,
  Users,
} from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useShopStore } from '../../stores/useShopStore';
import { Logo } from '../../components/navigation/Logo';
import { ScrollToTop } from '../../components/layout/StorefrontLayout';
import { Toasts } from '../../components/ui/Overlay';

const groups = [
  {
    label: 'Overview',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/admin/reports', label: 'Reports', icon: FileSpreadsheet },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { to: '/admin/products', label: 'Products', icon: ShoppingBag },
      { to: '/admin/categories', label: 'Categories', icon: Tags },
      { to: '/admin/brands', label: 'Brands', icon: Store },
      { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
      { to: '/admin/orders', label: 'Orders', icon: ClipboardList },
      { to: '/admin/customers', label: 'Customers', icon: Users },
    ],
  },
  {
    label: 'Content',
    items: [
      { to: '/admin/reviews', label: 'Reviews', icon: Star },
      { to: '/admin/discounts', label: 'Discounts', icon: Percent },
      { to: '/admin/coupons', label: 'Coupons', icon: Ticket },
      { to: '/admin/banners', label: 'Banners', icon: Image },
      { to: '/admin/collections', label: 'Collections', icon: Package },
      { to: '/admin/skincare-guides', label: 'Skincare guides', icon: BookOpen },
      { to: '/admin/marketing', label: 'Marketing', icon: Mail },
    ],
  },
  {
    label: 'System',
    items: [{ to: '/admin/settings', label: 'Settings', icon: Settings }],
  },
];

export const AdminLayout = () => {
  const session = useAccountStore((state) => state.session)!;
  const logout = useAccountStore((state) => state.logout);
  const theme = useShopStore((state) => state.theme);
  const setTheme = useShopStore((state) => state.setTheme);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const allItems = groups.flatMap((group) => group.items);
  const active = [...allItems].sort((a, b) => b.to.length - a.to.length).find((item) => (item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)));

  const sidebar = (
    <div className="admin-sidebar__inner">
      <div className="admin-sidebar__brand">
        <div aria-label="Glowvia admin dashboard"><Logo tone="light" /></div>
        <span className="admin-sidebar__badge">STUDIO / DEMO</span>
      </div>
      <nav className="admin-nav" aria-label="Admin navigation">
        {groups.map((group) => (
          <div className="admin-nav__group" key={group.label}>
            <p>{group.label}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                  <ChevronRight size={12} className="admin-nav__chevron" />
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="admin-sidebar__foot">
        <Link to="/" className="admin-sidebar__store-link"><Eye size={15} /> View storefront <ArrowUpRight size={12} /></Link>
        <div className="admin-sidebar__user">
          <span>{session.name.slice(0, 1)}</span>
          <div>
            <strong>{session.name}</strong>
            <em>{session.email}</em>
          </div>
        </div>
        <button type="button" className="admin-sidebar__logout" onClick={() => { logout(); navigate('/login'); }}><LogOut size={14} /> Sign out</button>
        <p className="admin-sidebar__demo">Demo authorization only. Replace with server-side roles and permissions before launch.</p>
      </div>
    </div>
  );

  return (
    <div className="admin-shell">
      <a className="skip-link" href="#admin-main">Skip to admin content</a>
      <ScrollToTop />
      <aside className={`admin-sidebar ${mobileOpen ? 'is-open' : ''}`}>{sidebar}</aside>
      {mobileOpen && <button type="button" className="admin-scrim" aria-label="Close admin menu" onClick={() => setMobileOpen(false)} />}
      <div className="admin-main-wrap">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button type="button" className="icon-btn admin-menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open admin navigation"><Menu size={19} /></button>
            <Link to="/admin" className="admin-topbar__crumb">Admin <ChevronRight size={12} /> <span>{active?.label ?? 'Dashboard'}</span></Link>
          </div>
          <div className="admin-topbar__right">
            <span className="admin-topbar__demo"><span aria-hidden="true" /> Demo state · localStorage</span>
            <button
              type="button"
              className="admin-topbar__icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle light and dark theme"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link to="/" className="admin-topbar__store" title="View storefront"><Store size={16} /></Link>
            <Link to="/account" className="admin-topbar__avatar" aria-label="View demo account">{session.name.slice(0, 1)}</Link>
          </div>
        </header>
        <main id="admin-main" className="admin-main">
          <Outlet />
        </main>
      </div>
      <Toasts />
    </div>
  );
};
