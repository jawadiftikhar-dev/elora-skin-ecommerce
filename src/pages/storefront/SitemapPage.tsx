import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { Breadcrumbs, SectionHeading } from '../../components/ui/Editorial';

const coreRoutes = [
  ['Home', '/'], ['Shop all', '/shop'], ['New arrivals', '/new-arrivals'], ['Bestsellers', '/best-sellers'], ['Trending', '/trending'], ['Sale & offers', '/sale'],
  ['Search', '/search'], ['Wishlist', '/wishlist'], ['Compare', '/compare'], ['Recently viewed', '/recently-viewed'], ['Cart', '/cart'], ['Checkout', '/checkout'],
  ['Order tracking', '/order-tracking'], ['Skin Studies', '/skincare-guides'], ['The Houses', '/brands'], ['Collections', '/collections'], ['About', '/about'],
  ['Free eCommerce template', '/free-ecommerce-website-template'], ['Contact', '/contact'], ['FAQs', '/faqs'], ['Shipping policy', '/shipping-policy'], ['Returns & refunds', '/return-policy'], ['Privacy policy', '/privacy-policy'],
  ['Terms & conditions', '/terms'], ['Sign in (demo)', '/login'], ['Create demo account', '/register'],
];

const accountRoutes = [
  ['Account overview', '/account'], ['Orders', '/account/orders'], ['Track order', '/account/track-order'], ['Addresses', '/account/addresses'],
  ['Payment methods', '/account/payment-methods'], ['Wishlist', '/account/wishlist'], ['Reviews', '/account/reviews'], ['Profile', '/account/profile'],
  ['Security', '/account/security'], ['Returns', '/account/returns'], ['Support', '/account/support'], ['Settings', '/account/settings'],
];

const adminRoutes = [
  ['Dashboard', '/admin'], ['Products', '/admin/products'], ['Categories', '/admin/categories'], ['Brands', '/admin/brands'], ['Orders', '/admin/orders'],
  ['Customers', '/admin/customers'], ['Inventory', '/admin/inventory'], ['Reviews', '/admin/reviews'], ['Discounts', '/admin/discounts'], ['Coupons', '/admin/coupons'],
  ['Banners', '/admin/banners'], ['Collections', '/admin/collections'], ['Skincare guides', '/admin/skincare-guides'], ['Marketing', '/admin/marketing'],
  ['Analytics', '/admin/analytics'], ['Reports', '/admin/reports'], ['Settings', '/admin/settings'],
];

export const SitemapPage = () => {
  usePageMeta({ title: 'Sitemap | Glowvia Skin', description: 'A complete index of storefront, account and demonstration admin routes.', path: '/sitemap' });
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const collections = useCatalogStore((state) => state.collections);
  const guides = useCatalogStore((state) => state.guides);
  const products = useCatalogStore((state) => state.products);

  return (
    <div className="section page-shell">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Sitemap' }]} />
        <div className="page-title-row" style={{ marginTop: '1rem' }}>
          <div><p className="eyebrow">Index</p><h1>Sitemap</h1></div>
          <p className="page-title-row__meta">Every route in this demonstration. Admin and account routes require demo sign-in. A production sitemap should include only indexable public pages.</p>
        </div>

        <div className="sitemap-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          <section>
            <h2 className="eyebrow">Storefront</h2>
            <ul style={{ marginTop: '0.8rem', display: 'grid', gap: '0.4rem' }}>
              {coreRoutes.map(([label, href]) => <li key={href}><Link to={href} className="inline-link" style={{ fontSize: '0.8rem' }}>{label}</Link></li>)}
            </ul>
          </section>
          <section>
            <h2 className="eyebrow">Categories</h2>
            <ul style={{ marginTop: '0.8rem', display: 'grid', gap: '0.4rem' }}>
              {categories.map((category) => <li key={category.slug}><Link to={`/category/${category.slug}`} className="inline-link" style={{ fontSize: '0.8rem' }}>{category.name}</Link></li>)}
            </ul>
            <h2 className="eyebrow" style={{ marginTop: '1.5rem' }}>Collections</h2>
            <ul style={{ marginTop: '0.8rem', display: 'grid', gap: '0.4rem' }}>
              {collections.map((collection) => <li key={collection.slug}><Link to={`/collections/${collection.slug}`} className="inline-link" style={{ fontSize: '0.8rem' }}>{collection.name}</Link></li>)}
            </ul>
          </section>
          <section>
            <h2 className="eyebrow">The Houses</h2>
            <ul style={{ marginTop: '0.8rem', display: 'grid', gap: '0.4rem' }}>
              {brands.map((brand) => <li key={brand.slug}><Link to={`/brands/${brand.slug}`} className="inline-link" style={{ fontSize: '0.8rem' }}>{brand.name}</Link></li>)}
            </ul>
            <h2 className="eyebrow" style={{ marginTop: '1.5rem' }}>Account</h2>
            <ul style={{ marginTop: '0.8rem', display: 'grid', gap: '0.4rem' }}>
              {accountRoutes.map(([label, href]) => <li key={href}><Link to={href} className="inline-link" style={{ fontSize: '0.8rem' }}>{label}</Link></li>)}
            </ul>
          </section>
        </div>

        <section style={{ marginTop: '3rem' }}>
          <SectionHeading eyebrow="Catalogue" title={<>Every <em>formula.</em></>} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.3rem 2rem' }}>
            {products.map((product) => <Link key={product.id} to={`/product/${product.slug}`} className="inline-link" style={{ fontSize: '0.72rem' }}>{product.name}</Link>)}
          </div>
        </section>

        <section style={{ marginTop: '3rem' }}>
          <SectionHeading eyebrow="Education" title={<>Every <em>study.</em></>} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.3rem 2rem' }}>
            {guides.map((guide) => <Link key={guide.slug} to={`/skincare-guides/${guide.slug}`} className="inline-link" style={{ fontSize: '0.72rem' }}>{guide.title}</Link>)}
          </div>
        </section>

        <section style={{ marginTop: '3rem', borderTop: '1px solid var(--line)', paddingTop: '1.5rem' }}>
          <h2 className="eyebrow">Demonstration admin</h2>
          <p style={{ fontSize: '0.7rem', color: 'var(--ink-3)', marginTop: '0.4rem' }}>Not intended for indexing. Requires the demo admin session.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1.2rem', marginTop: '0.8rem' }}>
            {adminRoutes.map(([label, href]) => <Link key={href} to={href} className="inline-link" style={{ fontSize: '0.72rem' }}>{label}</Link>)}
          </div>
        </section>
      </div>
    </div>
  );
};
