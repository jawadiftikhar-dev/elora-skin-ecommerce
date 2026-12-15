import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Filter, PackageSearch, X } from 'lucide-react';
import type { Banner, Product, ProductFilters, SortKey } from '../../types';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { applyFilters, defaultFilters, FilterPanel, SortSelect } from '../../components/products/FilterPanel';
import { ProductGrid } from '../../components/products/ProductCard';
import { Breadcrumbs, EmptyState } from '../../components/ui/Editorial';
import { Drawer } from '../../components/ui/Overlay';
import { SmartImage } from '../../components/ui/SmartImage';
import { usePageMeta } from '../../hooks/usePageMeta';

export interface ListingPageProps {
  title: string;
  eyebrow: string;
  description: string;
  products: Product[];
  breadcrumbs?: Array<{ label: string; to?: string }>;
  banner?: Banner;
  image?: string;
  imageAlt?: string;
  presetFilters?: Partial<ProductFilters>;
  defaultSort?: SortKey;
  hideCategoryFilter?: boolean;
  pageSize?: number;
  meta?: { title: string; description: string };
  extraMeta?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  headerExtra?: React.ReactNode;
}

const skinLabels: Record<string, string> = {
  dry: 'Dry',
  oily: 'Oily',
  combination: 'Combination',
  sensitive: 'Sensitive',
  normal: 'Normal',
};

export const ListingPage = ({
  title,
  eyebrow,
  description,
  products,
  breadcrumbs,
  banner,
  image,
  imageAlt,
  presetFilters,
  defaultSort = 'featured',
  hideCategoryFilter = false,
  pageSize = 12,
  meta,
  extraMeta,
  emptyTitle = 'Nothing in this edit yet.',
  emptyDescription = 'Try a different filter or explore the full catalogue.',
  headerExtra,
}: ListingPageProps) => {
  usePageMeta({
    title: meta?.title ?? `${title} | Glowvia Skin`,
    description: meta?.description ?? description,
    image: banner?.image ?? image,
    path: window.location.pathname,
  });
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const addToast = useUIStore((state) => state.addToast);
  const [filters, setFilters] = useState<ProductFilters>({ ...defaultFilters, ...presetFilters });
  const [sort, setSort] = useState<SortKey>(defaultSort);
  const [visible, setVisible] = useState(pageSize);
  const [filterDrawer, setFilterDrawer] = useState(false);

  useEffect(() => {
    setFilters({ ...defaultFilters, ...presetFilters });
    setSort(defaultSort);
    setVisible(pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(presetFilters), defaultSort, pageSize]);

  const results = useMemo(() => applyFilters(products, filters, sort), [products, filters, sort]);
  const shown = results.slice(0, visible);
  const activeCount =
    filters.category.length +
    filters.brand.length +
    filters.skinType.length +
    (filters.priceMin > 0 ? 1 : 0) +
    (filters.priceMax < 20000 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0);

  const clear = () => {
    setFilters({ ...defaultFilters, ...presetFilters });
    setVisible(pageSize);
    addToast({ tone: 'info', title: 'Filters cleared' });
  };

  const chips: Array<{ key: string; label: string; remove: () => void }> = [];
  filters.category.forEach((slug) => {
    const category = categories.find((entry) => entry.slug === slug);
    chips.push({
      key: `cat-${slug}`,
      label: category?.name ?? slug,
      remove: () => setFilters((current) => ({ ...current, category: current.category.filter((entry) => entry !== slug) })),
    });
  });
  filters.brand.forEach((slug) => {
    const brand = brands.find((entry) => entry.slug === slug);
    chips.push({
      key: `brand-${slug}`,
      label: brand?.name ?? slug,
      remove: () => setFilters((current) => ({ ...current, brand: current.brand.filter((entry) => entry !== slug) })),
    });
  });
  filters.skinType.forEach((type) => {
    chips.push({
      key: `skin-${type}`,
      label: skinLabels[type] ?? type,
      remove: () => setFilters((current) => ({ ...current, skinType: current.skinType.filter((entry) => entry !== type) })),
    });
  });
  if (filters.priceMin > 0 || filters.priceMax < 20000) {
    chips.push({
      key: 'price',
      label: `Rs. ${filters.priceMin.toLocaleString('en-PK')} – ${filters.priceMax.toLocaleString('en-PK')}`,
      remove: () => setFilters((current) => ({ ...current, priceMin: 0, priceMax: 20000 })),
    });
  }
  if (filters.inStockOnly) {
    chips.push({
      key: 'stock',
      label: 'In stock',
      remove: () => setFilters((current) => ({ ...current, inStockOnly: false })),
    });
  }
  if (filters.onSaleOnly) {
    chips.push({
      key: 'sale',
      label: 'On sale',
      remove: () => setFilters((current) => ({ ...current, onSaleOnly: false })),
    });
  }

  const filterPanel = (
    <FilterPanel filters={filters} onChange={(next) => { setFilters(next); setVisible(pageSize); }} onClear={clear} hideCategory={hideCategoryFilter} />
  );

  return (
    <div className="listing-page">
      <header className={`page-hero ${banner || image ? 'page-hero--image' : ''}`}>
        {(banner || image) && (
          <SmartImage
            src={banner?.image ?? image ?? ''}
            alt={banner?.imageAlt ?? imageAlt ?? ''}
            priority
          />
        )}
        <div className="container">
          <Breadcrumbs items={breadcrumbs ?? [{ label: title }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h1>{title}</h1>
              <p className="page-hero__description">{description}</p>
              {headerExtra}
              {extraMeta && <p className="page-hero__meta">{extraMeta}</p>}
            </div>
            <div className="page-hero__aside">
              <span><strong>{products.length}</strong> formulas in this edit</span>
              <span>Prices in PKR · delivery across Pakistan</span>
              <span>Demo catalogue · images generated for this build</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container" style={{ paddingTop: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
        <div className="listing-layout">
          <div className="listing-sidebar">{filterPanel}</div>
          <div>
            <div className="listing-toolbar">
              <div className="listing-toolbar__left">
                <button type="button" className="filter-toggle" onClick={() => setFilterDrawer(true)}>
                  <Filter size={14} /> Filters {activeCount > 0 && `(${activeCount})`}
                </button>
                <span className="listing-toolbar__count">{results.length} products</span>
              </div>
              <div className="listing-toolbar__actions">
                <SortSelect value={sort} onChange={(value) => { setSort(value); setVisible(pageSize); }} />
              </div>
            </div>

            {chips.length > 0 && (
              <div className="active-chips" aria-label="Active filters">
                {chips.map((chip) => (
                  <span className="active-chip" key={chip.key}>
                    {chip.label}
                    <button type="button" onClick={chip.remove} aria-label={`Remove ${chip.label} filter`}><X size={11} /></button>
                  </span>
                ))}
                <button type="button" className="active-chip" onClick={clear} style={{ cursor: 'pointer' }}>Clear all</button>
              </div>
            )}

            {results.length > 0 ? (
              <>
                <ProductGrid products={shown} columns={3} priorityCount={3} />
                <div className="listing-footer">
                  <p className="listing-footer__note">
                    Showing {Math.min(visible, results.length)} of {results.length} formulas
                  </p>
                  {visible < results.length ? (
                    <button type="button" className="btn btn--outline" onClick={() => setVisible((value) => value + pageSize)}>
                      Load more <ChevronRight size={14} />
                    </button>
                  ) : (
                    <p className="listing-footer__note">You have seen the whole edit.</p>
                  )}
                </div>
              </>
            ) : (
              <EmptyState
                icon={<PackageSearch size={26} />}
                title={emptyTitle}
                description={emptyDescription}
                action={{ label: 'Shop the full catalogue', to: '/shop' }}
              />
            )}
          </div>
        </div>
      </div>

      <Drawer open={filterDrawer} onClose={() => setFilterDrawer(false)} title="Filter the catalogue" side="left" footer={<button type="button" className="btn btn--solid btn--full" onClick={() => setFilterDrawer(false)}>Show {results.length} products</button>}>
        <div className="mobile-filters">{filterPanel}</div>
      </Drawer>
    </div>
  );
};
