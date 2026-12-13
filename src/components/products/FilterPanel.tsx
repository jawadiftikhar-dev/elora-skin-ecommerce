import type { Product, ProductFilters, SkinType, SortKey } from '../../types';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { formatPrice } from '../../utils/format';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useState } from 'react';

export const defaultFilters: ProductFilters = {
  category: [],
  brand: [],
  skinType: [],
  priceMin: 0,
  priceMax: 20000,
  inStockOnly: false,
  onSaleOnly: false,
  search: '',
};

const skinTypes = [
  { value: 'dry', label: 'Dry' },
  { value: 'oily', label: 'Oily' },
  { value: 'combination', label: 'Combination' },
  { value: 'sensitive', label: 'Sensitive' },
  { value: 'normal', label: 'Normal' },
];

export const activeFilterCount = (filters: ProductFilters) =>
  filters.category.length +
  filters.brand.length +
  filters.skinType.length +
  (filters.priceMin > 0 ? 1 : 0) +
  (filters.priceMax < 20000 ? 1 : 0) +
  (filters.inStockOnly ? 1 : 0) +
  (filters.onSaleOnly ? 1 : 0);

const FilterSection = ({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`filter-section ${open ? 'is-open' : ''}`.trim()}>
      <button type="button" className="filter-section__head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && <div className="filter-section__body">{children}</div>}
    </div>
  );
};

export const FilterPanel = ({
  filters,
  onChange,
  onClear,
  hideCategory = false,
}: {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
  onClear: () => void;
  hideCategory?: boolean;
}) => {
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const count = activeFilterCount(filters);

  const toggleArray = (key: 'category' | 'brand' | 'skinType', value: string) => {
    const list = filters[key];
    onChange({
      ...filters,
      [key]: list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value],
    });
  };

  return (
    <aside className="filters" aria-label="Filter products">
      <div className="filters__head">
        <h2><SlidersHorizontal size={16} aria-hidden="true" /> Filters {count > 0 && <span className="filters__count">{count}</span>}</h2>
        {count > 0 && <button type="button" className="text-link" onClick={onClear}>Clear all <X size={13} /></button>}
      </div>

      {!hideCategory && (
        <FilterSection title="Category">
          <fieldset className="check-list">
            <legend className="sr-only">Filter by category</legend>
            {categories.map((category) => (
              <label key={category.slug} className="check-row">
                <input
                  type="checkbox"
                  checked={filters.category.includes(category.slug)}
                  onChange={() => toggleArray('category', category.slug)}
                />
                <span className="check-row__mark" aria-hidden="true" />
                <span>{category.name}</span>
              </label>
            ))}
          </fieldset>
        </FilterSection>
      )}

      <FilterSection title="House">
        <fieldset className="check-list">
          <legend className="sr-only">Filter by house</legend>
          {brands.map((brand) => (
            <label key={brand.slug} className="check-row">
              <input
                type="checkbox"
                checked={filters.brand.includes(brand.slug)}
                onChange={() => toggleArray('brand', brand.slug)}
              />
              <span className="check-row__mark" aria-hidden="true" />
              <span>{brand.name}</span>
            </label>
          ))}
        </fieldset>
      </FilterSection>

      <FilterSection title="Price">
        <div className="price-filter">
          <div className="price-filter__inputs">
            <label>
              <span>Min</span>
              <input
                type="number"
                min={0}
                step={500}
                value={filters.priceMin || ''}
                placeholder="0"
                onChange={(event) => onChange({ ...filters, priceMin: Number(event.target.value) || 0 })}
              />
            </label>
            <span aria-hidden="true">—</span>
            <label>
              <span>Max</span>
              <input
                type="number"
                min={0}
                step={500}
                value={filters.priceMax || ''}
                placeholder="20000"
                onChange={(event) => onChange({ ...filters, priceMax: Number(event.target.value) || 20000 })}
              />
            </label>
          </div>
          <div className="price-filter__quick">
            {[5000, 10000, 15000].map((max) => (
              <button
                key={max}
                type="button"
                className={filters.priceMax === max && filters.priceMin === 0 ? 'is-active' : ''}
                onClick={() => onChange({ ...filters, priceMin: 0, priceMax: max })}
              >
                Under {formatPrice(max)}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Skin type">
        <fieldset className="check-list">
          <legend className="sr-only">Filter by skin type</legend>
          {skinTypes.map((skin) => (
            <label key={skin.value} className="check-row">
              <input
                type="checkbox"
                checked={filters.skinType.includes(skin.value)}
                onChange={() => toggleArray('skinType', skin.value)}
              />
              <span className="check-row__mark" aria-hidden="true" />
              <span>{skin.label}</span>
            </label>
          ))}
        </fieldset>
      </FilterSection>

      <FilterSection title="Availability">
        <label className="check-row">
          <input type="checkbox" checked={filters.inStockOnly} onChange={() => onChange({ ...filters, inStockOnly: !filters.inStockOnly })} />
          <span className="check-row__mark" aria-hidden="true" />
          <span>In stock only</span>
        </label>
        <label className="check-row">
          <input type="checkbox" checked={filters.onSaleOnly} onChange={() => onChange({ ...filters, onSaleOnly: !filters.onSaleOnly })} />
          <span className="check-row__mark" aria-hidden="true" />
          <span>On sale</span>
        </label>
      </FilterSection>
    </aside>
  );
};

export const SortSelect = ({ value, onChange }: { value: SortKey; onChange: (value: SortKey) => void }) => (
  <label className="sort-select">
    <span>Sort</span>
    <select value={value} onChange={(event) => onChange(event.target.value as SortKey)} aria-label="Sort products">
      <option value="featured">Featured</option>
      <option value="popularity">Most loved</option>
      <option value="newest">Newest</option>
      <option value="price-asc">Price: low to high</option>
      <option value="price-desc">Price: high to low</option>
      <option value="rating">Rating</option>
    </select>
    <ChevronDown size={14} aria-hidden="true" />
  </label>
);

export const applyFilters = (
  products: Product[],
  filters: ProductFilters,
  sort: SortKey,
): Product[] => {
  const filtered = products.filter((product) => {
    if (filters.category.length && !filters.category.includes(product.category)) return false;
    if (filters.brand.length && !filters.brand.includes(product.brandSlug)) return false;
    if (filters.skinType.length && !product.skinTypes.includes('all') && !filters.skinType.some((type) => product.skinTypes.includes(type as SkinType))) return false;
    if (product.price < filters.priceMin || product.price > filters.priceMax) return false;
    if (filters.inStockOnly && product.inventory <= 0) return false;
    if (filters.onSaleOnly && !product.compareAtPrice) return false;
    if (filters.search) {
      const haystack = `${product.name} ${product.subtitle} ${product.category} ${product.brandSlug}`.toLowerCase();
      if (!haystack.includes(filters.search.toLowerCase())) return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return +new Date(b.createdAt) - +new Date(a.createdAt);
      case 'popularity':
        return b.sold - a.sold;
      case 'featured':
      default:
        return Number(b.featured) - Number(a.featured) || b.sold - a.sold;
    }
  });
};
