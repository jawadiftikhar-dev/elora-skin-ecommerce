import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Header, AnnouncementBar } from './Header';
import { Footer } from './Footer';
import { MobileMenu } from './MobileMenu';
import { SearchOverlay } from '../navigation/SearchOverlay';
import { CartDrawer } from './CartDrawer';
import { Toasts } from '../ui/Overlay';
import { QuickView } from '../products/QuickView';
import { useReduced } from '../../hooks/useUI';

export const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const PageTransition = () => {
  const location = useLocation();
  const reduced = useReduced();
  return (
    <motion.div
      key={location.pathname}
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <Outlet />
    </motion.div>
  );
};

export const StorefrontLayout = () => (
  <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <ScrollToTop />
    <AnnouncementBar />
    <Header />
    <main id="main-content" tabIndex={-1}>
      <AnimatePresence mode="wait">
        <PageTransition />
      </AnimatePresence>
    </main>
    <Footer />
    <MobileMenu />
    <SearchOverlay />
    <CartDrawer />
    <QuickView />
    <Toasts />
  </div>
);
