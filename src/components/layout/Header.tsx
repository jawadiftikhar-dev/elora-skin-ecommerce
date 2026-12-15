import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { NAV_LINKS } from '../../config/site';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useAccountStore } from '../../stores/useAccountStore';
import { useUIStore } from '../../stores/useUIStore';
import { useReduced, useScrollPosition } from '../../hooks/useUI';
import { assetUrl } from '../../utils/assets';
import { Logo } from '../navigation/Logo';

const announcements = [
  'Complimentary delivery across Pakistan on orders over Rs. 15,000',
  'The Monsoon Reset edit has arrived — barrier care for humid days',
  'Use code GLOWVIA10 for 10% off your first completed ritual',
];

export const AnnouncementBar = () => {
  const [index, setIndex] = useState(0);
  const [closed, setClosed] = useState(() => {
    try {
      return window.localStorage.getItem('glowvia-announcement-closed') === 'true';
    } catch {
      return false;
    }
  });
  const reduced = useReduced();
  const settings = useCatalogStore((state) => state.settings);
  const messages = settings.announcementMessages?.length ? settings.announcementMessages : announcements;

  useEffect(() => {
    if (reduced || closed) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % messages.length), 6500);
    return () => window.clearInterval(timer);
  }, [closed, messages.length, reduced]);

  if (closed) return null;

  const move = (direction: number) =>
    setIndex((value) => (value + direction + messages.length) % messages.length);

  const close = () => {
    setClosed(true);
    try {
      window.localStorage.setItem('glowvia-announcement-closed', 'true');
    } catch {
      /* storage may be unavailable */
    }
  };

  return (
    <div className="announcement" role="region" aria-label="Store announcements">
      <div className="announcement__inner container">
        <div className="announcement__nav" aria-hidden="true">
          <button type="button" onClick={() => move(-1)} aria-label="Previous announcement" tabIndex={0}>
            <ChevronLeft size={14} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next announcement" tabIndex={0}>
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="announcement__messages" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {messages[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="announcement__right">
          <span className="announcement__note">PKR · Nationwide delivery</span>
          <button type="button" className="announcement__close" onClick={close} aria-label="Dismiss announcements">
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Header = () => {
  const location = useLocation();
  const [shopOpen, setShopOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const scrolled = useScrollPosition(8);
  const cart = useShopStore((state) => state.cart);
  const wishlist = useShopStore((state) => state.wishlist);
  const theme = useShopStore((state) => state.theme);
  const setTheme = useShopStore((state) => state.setTheme);
  const session = useAccountStore((state) => state.session);
  const openSearch = useUIStore((state) => state.openSearch);
  const openCart = useUIStore((state) => state.openCart);
  const setMenuOpen = useUIStore((state) => state.setMenuOpen);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setShopOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShopOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const openShopMenu = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setShopOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setShopOpen(false), 160);
  };

  const toggleTheme = () => {
    const resolved = document.documentElement.dataset.theme;
    setTheme(resolved === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header__inner container">
          <div className="site-header__brand">
            <button
              type="button"
              className="icon-btn site-header__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <Logo />
          </div>

          <nav className="primary-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) =>
              link.hasMenu ? (
                <div
                  key={link.label}
                  className="primary-nav__item"
                  onMouseEnter={openShopMenu}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    className={`primary-nav__link ${shopOpen ? 'is-open' : ''}`.trim()}
                    aria-expanded={shopOpen}
                    aria-controls="shop-mega-menu"
                    onClick={() => setShopOpen((value) => !value)}
                  >
                    <span className="primary-nav__label" data-label={link.label}><span>{link.label}</span></span>
                    <span className="primary-nav__chevron" aria-hidden="true">+</span>
                  </button>
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) => `primary-nav__link ${isActive ? 'is-active' : ''}`.trim()}
                >
                  <span className="primary-nav__label" data-label={link.label}><span>{link.label}</span></span>
                </NavLink>
              ),
            )}
          </nav>

          <div className="header-utilities">
            <button type="button" className="header-utility" onClick={openSearch} aria-label="Search the catalogue">
              <Search size={18} />
              <span className="header-utility__label">Search</span>
            </button>
            <Link to={session ? '/account' : '/login'} className="header-utility" aria-label="Account">
              <User size={18} />
              <span className="header-utility__label">{session ? 'Account' : 'Sign in'}</span>
            </Link>
            <Link to="/wishlist" className="header-utility header-utility--count" aria-label={`Wishlist, ${wishlist.length} items`}>
              <Heart size={18} />
              {wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}
            </Link>
            <button
              type="button"
              className="header-utility header-utility--count"
              onClick={openCart}
              aria-label={`Shopping bag, ${cartCount} items`}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
            </button>
            <button
              type="button"
              className="header-utility header-utility--theme"
              onClick={toggleTheme}
              aria-label={theme === 'dark' || (theme === 'system' && document.documentElement.dataset.theme === 'dark') ? 'Switch to light theme' : 'Switch to dark theme'}
              title="Toggle light and dark theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {shopOpen && <MegaMenu onClose={() => setShopOpen(false)} onMouseEnter={openShopMenu} onMouseLeave={scheduleClose} />}
        </AnimatePresence>
      </header>
      {shopOpen && <button className="mega-scrim" type="button" aria-label="Close menu" onClick={() => setShopOpen(false)} />}
    </>
  );
};

const MegaMenu = ({
  onClose,
  onMouseEnter,
  onMouseLeave,
}: {
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) => {
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const products = useCatalogStore((state) => state.products);
  const guides = useCatalogStore((state) => state.guides);
  const featured = products.find((product) => product.slug === 'barrier-restore-ceramide-cream') ?? products[0];
  const study = guides[0];
  const reduced = useReduced();

  return (
    <motion.div
      id="shop-mega-menu"
      className="mega"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={reduced ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mega__inner container">
        <div className="mega__categories">
          <p className="eyebrow">The catalogue · {products.length} formulas</p>
          <div className="mega__grid">
            {categories.map((category) => {
              const count = products.filter((product) => product.category === category.slug).length;
              return (
                <Link key={category.slug} to={`/category/${category.slug}`} className="mega-category" onClick={onClose}>
                  <div className="mega-category__image">
                    <img src={assetUrl(category.image)} alt="" loading="lazy" />
                  </div>
                  <span className="mega-category__index">{category.index}</span>
                  <span className="mega-category__name">{category.name}</span>
                  <span className="mega-category__count">{count} formulas</span>
                </Link>
              );
            })}
          </div>
          <div className="mega__lower">
            <div className="mega__concerns">
              <div className="mega__lower-head">
                <span className="eyebrow">Shop by concern</span>
                <Link to="/shop" onClick={onClose}>All 44 formulas <ArrowUpRight size={12} /></Link>
              </div>
              <div className="mega__concern-links">
                <Link to="/collections/the-barrier-ritual" className="mega__concern" onClick={onClose}>
                  <span>Barrier care</span>
                  <em>Cleanse · hydrate · seal</em>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link to="/collections/daylight-clarity" className="mega__concern" onClick={onClose}>
                  <span>Brightening</span>
                  <em>Vitamin C · niacinamide</em>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link to="/collections/monsoon-reset" className="mega__concern" onClick={onClose}>
                  <span>Humidity reset</span>
                  <em>Lighter layers for heat</em>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
            {study && (
              <Link to="/skincare-guides" className="mega__study" onClick={onClose}>
                <div className="mega__study-image">
                  <img src={assetUrl(study.image)} alt="" loading="lazy" />
                </div>
                <div className="mega__study-copy">
                  <span>Skin Studies · {guides.length}</span>
                  <strong>Read your skin.</strong>
                  <em>Practical guides. No miracle claims.</em>
                </div>
                <ArrowUpRight size={15} className="mega__study-arrow" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
        <div className="mega__aside">
          <div className="mega__links">
            <Link to="/shop" onClick={onClose} className="mega__shop-all">Shop all <ArrowRight size={14} /></Link>
            <div className="mega__link-row">
              <Link to="/new-arrivals" onClick={onClose}>New arrivals</Link>
              <Link to="/best-sellers" onClick={onClose}>Bestsellers</Link>
              <Link to="/sale" onClick={onClose}>Sale & offers</Link>
              <Link to="/collections" onClick={onClose}>Collections</Link>
            </div>
            <div className="mega__houses">
              <span className="eyebrow">The six houses</span>
              {brands.map((brand) => (
                <Link key={brand.slug} to={`/brands/${brand.slug}`} onClick={onClose}>
                  {brand.name} <span>{brand.number}</span>
                </Link>
              ))}
            </div>
          </div>
          {featured && (
            <Link to={`/product/${featured.slug}`} className="mega__feature" onClick={onClose}>
              <img src={assetUrl(featured.gallery[0].src)} alt="" loading="lazy" />
              <div>
                <span className="eyebrow">Most loved</span>
                <p>{featured.name}</p>
                <span className="text-link">View formula <ArrowRight size={13} /></span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};
