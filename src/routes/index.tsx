import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StorefrontLayout, ScrollToTop } from '../components/layout/StorefrontLayout';
import { Toasts } from '../components/ui/Overlay';
import { ThemeManager } from '../components/layout/ThemeManager';

import { HomePage } from '../pages/storefront/HomePage';
import { ShopPage, CategoryPage } from '../pages/storefront/CatalogPages';
import { NewArrivalsPage, BestSellersPage, TrendingPage, SalePage } from '../pages/storefront/CuratedPages';
import { ProductPage } from '../pages/storefront/ProductPage';
import { BrandsPage, BrandDetailPage } from '../pages/storefront/BrandPages';
import { GuidesPage, GuideDetailPage } from '../pages/storefront/GuidePages';
import { CollectionsPage, CollectionDetailPage } from '../pages/storefront/CollectionPages';
import { SearchPage } from '../pages/storefront/SearchPage';
import { WishlistPage, ComparePage, RecentlyViewedPage } from '../pages/storefront/WishlistPages';
import { CartPage } from '../pages/storefront/CartPage';
import { CheckoutPage } from '../pages/storefront/CheckoutPage';
import { OrderConfirmationPage } from '../pages/storefront/OrderConfirmationPage';
import { OrderTrackingPage } from '../pages/storefront/OrderTrackingPage';
import { AboutPage, ContactPage, FAQPage, PolicyPage, NotFoundPage } from '../pages/storefront/StaticPages';
import { SitemapPage } from '../pages/storefront/SitemapPage';
import { TemplatePage } from '../pages/storefront/TemplatePage';
import { LoginPage, RegisterPage } from '../pages/storefront/AuthPages';
import { RouteErrorPage } from '../pages/RouteErrorPage';
import { AccountLayout, RequireAuth } from '../pages/account/AccountLayout';
import { AdminLayout } from '../pages/admin/AdminLayout';

const AccountOverviewPage = lazy(() => import('../pages/account/AccountOverviewPage').then((module) => ({ default: module.AccountOverviewPage })));
const AccountOrdersPage = lazy(() => import('../pages/account/AccountOrdersPage').then((module) => ({ default: module.AccountOrdersPage })));
const AccountOrderDetailPage = lazy(() => import('../pages/account/AccountOrdersPage').then((module) => ({ default: module.AccountOrderDetailPage })));
const accountPage = (name: string) => lazy(() => import('../pages/account/AccountPages').then((module) => ({ default: (module as unknown as Record<string, React.ComponentType>)[name] })));

const AddressesPage = accountPage('AddressesPage');
const PaymentMethodsPage = accountPage('AccountPaymentMethodsPage');
const AccountWishlistPage = accountPage('AccountWishlistPage');
const AccountReviewsPage = accountPage('AccountReviewsPage');
const ProfilePage = accountPage('AccountProfilePage');
const SecurityPage = accountPage('AccountSecurityPage');
const ReturnsPage = accountPage('AccountReturnsPage');
const SupportPage = accountPage('AccountSupportPage');
const SettingsPage = accountPage('AccountSettingsPage');
const AccountTrackOrderPage = accountPage('AccountTrackOrderPage');

const AdminDashboardPage = lazy(() => import('../pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminProductsPage = lazy(() => import('../pages/admin/AdminProductPages').then((m) => ({ default: m.AdminProductsPage })));
const AdminProductFormPage = lazy(() => import('../pages/admin/AdminProductPages').then((m) => ({ default: m.AdminProductFormPage })));
const AdminCategoriesPage = lazy(() => import('../pages/admin/AdminTaxonomyPages').then((m) => ({ default: m.AdminCategoriesPage })));
const AdminBrandsPage = lazy(() => import('../pages/admin/AdminTaxonomyPages').then((m) => ({ default: m.AdminBrandsPage })));
const AdminOrdersPage = lazy(() => import('../pages/admin/AdminOrderPages').then((m) => ({ default: m.AdminOrdersPage })));
const AdminOrderDetailPage = lazy(() => import('../pages/admin/AdminOrderPages').then((m) => ({ default: m.AdminOrderDetailPage })));
const AdminCustomersPage = lazy(() => import('../pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminCustomersPage })));
const AdminInventoryPage = lazy(() => import('../pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminInventoryPage })));
const AdminReviewsPage = lazy(() => import('../pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminReviewsPage })));
const AdminCouponsPage = lazy(() => import('../pages/admin/AdminPromotionPages').then((m) => ({ default: m.AdminCouponsPage })));
const AdminDiscountsPage = lazy(() => import('../pages/admin/AdminPromotionPages').then((m) => ({ default: m.AdminDiscountsPage })));
const AdminBannersPage = lazy(() => import('../pages/admin/AdminContentPages').then((m) => ({ default: m.AdminBannersPage })));
const AdminCollectionsPage = lazy(() => import('../pages/admin/AdminContentPages').then((m) => ({ default: m.AdminCollectionsPage })));
const AdminGuidesPage = lazy(() => import('../pages/admin/AdminContentPages').then((m) => ({ default: m.AdminGuidesPage })));
const AdminMarketingPage = lazy(() => import('../pages/admin/AdminMarketingAnalyticsPages').then((m) => ({ default: m.AdminMarketingPage })));
const AdminAnalyticsPage = lazy(() => import('../pages/admin/AdminMarketingAnalyticsPages').then((m) => ({ default: m.AdminAnalyticsPage })));
const AdminReportsPage = lazy(() => import('../pages/admin/AdminMarketingAnalyticsPages').then((m) => ({ default: m.AdminReportsPage })));
const AdminSettingsPage = lazy(() => import('../pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage })));

const Loader = ({ admin = false }: { admin?: boolean }) => (
  <div className={admin ? 'admin-loading' : 'page-loading'} role="status" aria-live="polite">
    <span className="page-loading__mark" aria-hidden="true">G</span>
    <p>Preparing the page…</p>
  </div>
);

const withSuspense = (node: ReactNode, admin = false) => <Suspense fallback={<Loader admin={admin} />}>{node}</Suspense>;

const AuthRoute = ({ children }: { children: ReactNode }) => (
  <>
    <ScrollToTop />
    {children}
    <Toasts />
  </>
);

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

const router = createBrowserRouter([
  {
    element: <StorefrontLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', element: <ShopPage /> },
      { path: 'category/:slug', element: <CategoryPage /> },
      { path: 'product/:slug', element: <ProductPage /> },
      { path: 'brands', element: <BrandsPage /> },
      { path: 'brands/:slug', element: <BrandDetailPage /> },
      { path: 'skincare-guides', element: <GuidesPage /> },
      { path: 'skincare-guides/:slug', element: <GuideDetailPage /> },
      { path: 'collections', element: <CollectionsPage /> },
      { path: 'collections/:slug', element: <CollectionDetailPage /> },
      { path: 'new-arrivals', element: <NewArrivalsPage /> },
      { path: 'best-sellers', element: <BestSellersPage /> },
      { path: 'trending', element: <TrendingPage /> },
      { path: 'sale', element: <SalePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      { path: 'compare', element: <ComparePage /> },
      { path: 'recently-viewed', element: <RecentlyViewedPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'order-confirmation/:reference', element: <OrderConfirmationPage /> },
      { path: 'order-tracking', element: <OrderTrackingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'faqs', element: <FAQPage /> },
      { path: 'shipping-policy', element: <PolicyPage policy="shipping" /> },
      { path: 'return-policy', element: <PolicyPage policy="returns" /> },
      { path: 'privacy-policy', element: <PolicyPage policy="privacy" /> },
      { path: 'terms', element: <PolicyPage policy="terms" /> },
      { path: 'sitemap', element: <SitemapPage /> },
      { path: 'free-ecommerce-website-template', element: <TemplatePage /> },
      {
        element: <RequireAuth />,
        children: [
          {
            element: <AccountLayout />,
            children: [
              { path: 'account', element: withSuspense(<AccountOverviewPage />) },
              { path: 'account/orders', element: withSuspense(<AccountOrdersPage />) },
              { path: 'account/orders/:id', element: withSuspense(<AccountOrderDetailPage />) },
              { path: 'account/track-order', element: withSuspense(<AccountTrackOrderPage />) },
              { path: 'account/addresses', element: withSuspense(<AddressesPage />) },
              { path: 'account/payment-methods', element: withSuspense(<PaymentMethodsPage />) },
              { path: 'account/wishlist', element: withSuspense(<AccountWishlistPage />) },
              { path: 'account/reviews', element: withSuspense(<AccountReviewsPage />) },
              { path: 'account/profile', element: withSuspense(<ProfilePage />) },
              { path: 'account/security', element: withSuspense(<SecurityPage />) },
              { path: 'account/returns', element: withSuspense(<ReturnsPage />) },
              { path: 'account/support', element: withSuspense(<SupportPage />) },
              { path: 'account/settings', element: withSuspense(<SettingsPage />) },
            ],
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '/login', element: <AuthRoute><LoginPage /></AuthRoute>, errorElement: <RouteErrorPage /> },
  { path: '/register', element: <AuthRoute><RegisterPage /></AuthRoute>, errorElement: <RouteErrorPage /> },
  {
    path: '/admin',
    element: <RequireAuth role="admin" />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: withSuspense(<AdminDashboardPage />, true) },
          { path: 'products', element: withSuspense(<AdminProductsPage />, true) },
          { path: 'products/create', element: withSuspense(<AdminProductFormPage />, true) },
          { path: 'products/:id/edit', element: withSuspense(<AdminProductFormPage />, true) },
          { path: 'categories', element: withSuspense(<AdminCategoriesPage />, true) },
          { path: 'brands', element: withSuspense(<AdminBrandsPage />, true) },
          { path: 'orders', element: withSuspense(<AdminOrdersPage />, true) },
          { path: 'orders/:id', element: withSuspense(<AdminOrderDetailPage />, true) },
          { path: 'customers', element: withSuspense(<AdminCustomersPage />, true) },
          { path: 'inventory', element: withSuspense(<AdminInventoryPage />, true) },
          { path: 'reviews', element: withSuspense(<AdminReviewsPage />, true) },
          { path: 'discounts', element: withSuspense(<AdminDiscountsPage />, true) },
          { path: 'coupons', element: withSuspense(<AdminCouponsPage />, true) },
          { path: 'banners', element: withSuspense(<AdminBannersPage />, true) },
          { path: 'collections', element: withSuspense(<AdminCollectionsPage />, true) },
          { path: 'skincare-guides', element: withSuspense(<AdminGuidesPage />, true) },
          { path: 'marketing', element: withSuspense(<AdminMarketingPage />, true) },
          { path: 'analytics', element: withSuspense(<AdminAnalyticsPage />, true) },
          { path: 'reports', element: withSuspense(<AdminReportsPage />, true) },
          { path: 'settings', element: withSuspense(<AdminSettingsPage />, true) },
        ],
      },
    ],
  },
], { basename });

export const App = () => (
  <>
    <ThemeManager />
    <RouterProvider router={router} />
  </>
);
