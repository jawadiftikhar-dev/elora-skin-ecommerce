import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useDebounce, useEscape, useFocusTrap, useLockBody } from '../../hooks/useUI';
import { formatPrice } from '../../utils/format';
import { SmartImage } from '../ui/SmartImage';
import { assetUrl } from '../../utils/assets';

const MAX_RECENT = 4;

export const SearchOverlay = () => {
  const open = useUIStore((state) => state.searchOpen);
  const close = useUIStore((state) => state.closeSearch);
  const products = useCatalogStore((state) => state.products);
  const guides = useCatalogStore((state) => state.guides);
  const categories = useCatalogStore((state) => state.categories);
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>(() => {
    try {
      return JSON.parse(window.localStorage.getItem('glowvia-recent-searches') ?? '[]') as string[];
    } catch {
      return [];
    }
  });
  const debounced = useDebounce(query, 180);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  useLockBody(open);
  useEscape(open, close);
  useFocusTrap(open, panelRef);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const results = useMemo(() => {
    const term = debounced.trim().toLowerCase();
    if (!term) return { products: [], guides: [], categories: [] };
    return {
      products: products
        .filter((product) =>
          `${product.name} ${product.subtitle} ${product.category} ${product.brandSlug}`.toLowerCase().includes(term),
        )
        .slice(0, 4),
      guides: guides
        .filter((guide) => `${guide.title} ${guide.topic} ${guide.subtitle}`.toLowerCase().includes(term))
        .slice(0, 3),
      categories: categories.filter((category) => category.name.toLowerCase().includes(term)).slice(0, 3),
    };
  }, [debounced, products, guides, categories]);

  const total = results.products.length + results.guides.length + results.categories.length;

  const saveRecent = (term: string) => {
    const next = [term, ...recent.filter((entry) => entry !== term)].slice(0, MAX_RECENT);
    setRecent(next);
    try {
      window.localStorage.setItem('glowvia-recent-searches', JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    saveRecent(term);
    close();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  if (typeof document === 'undefined') return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search Glowvia Skin"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button type="button" className="search-overlay__backdrop" aria-label="Close search" onClick={close} />
          <motion.div
            ref={panelRef}
            className="search-overlay__panel"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container">
              <div className="search-overlay__top">
                <span className="eyebrow">Search the catalogue</span>
                <button type="button" className="icon-btn" onClick={close} aria-label="Close search">
                  <X size={20} />
                </button>
              </div>
              <form className="search-overlay__form" onSubmit={submit} role="search">
                <Search size={24} aria-hidden="true" />
                <label htmlFor="global-search" className="sr-only">Search products, guides and categories</label>
                <input
                  ref={inputRef}
                  id="global-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try “barrier”, “vitamin C” or “oud”"
                  autoComplete="off"
                  type="search"
                />
                <button type="submit" className="btn btn--solid">Search <ArrowRight size={15} /></button>
              </form>

              {!query.trim() && (
                <div className="search-overlay__empty">
                  <div>
                    <p className="eyebrow">Popular searches</p>
                    <div className="search-suggestions">
                      {['Barrier cream', 'Vitamin C', 'Perfume', 'Face mask', 'Cleanser'].map((term) => (
                        <button key={term} type="button" onClick={() => setQuery(term)}>{term}</button>
                      ))}
                    </div>
                  </div>
                  {recent.length > 0 && (
                    <div>
                      <p className="eyebrow">Recent</p>
                      <div className="search-suggestions">
                        {recent.map((term) => <button key={term} type="button" onClick={() => setQuery(term)}>{term}</button>)}
                      </div>
                    </div>
                  )}
                  <div className="search-overlay__categories">
                    <p className="eyebrow">Browse by category</p>
                    <div className="search-category-row">
                      {categories.map((category) => (
                        <Link key={category.slug} to={`/category/${category.slug}`} onClick={close}>
                          <img src={assetUrl(category.image)} alt="" loading="lazy" />
                          <span>{category.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {query.trim() && (
                <div className="search-results" aria-live="polite">
                  <p className="search-results__count">
                    {total > 0 ? `${total} suggestion${total === 1 ? '' : 's'} for “${debounced}”` : `No results for “${debounced}”`}
                  </p>
                  {results.products.length > 0 && (
                    <div className="search-results__group">
                      <p className="eyebrow">Formulas</p>
                      <div className="search-products">
                        {results.products.map((product) => (
                          <Link key={product.id} to={`/product/${product.slug}`} onClick={close} className="search-product">
                            <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                            <div>
                              <strong>{product.name}</strong>
                              <span>{product.subtitle}</span>
                              <em>{formatPrice(product.price)}</em>
                            </div>
                            <ArrowRight size={14} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {results.categories.length > 0 && (
                    <div className="search-results__group">
                      <p className="eyebrow">Categories</p>
                      {results.categories.map((category) => (
                        <Link key={category.slug} to={`/category/${category.slug}`} onClick={close} className="search-text-result">
                          {category.name} <ArrowRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                  {results.guides.length > 0 && (
                    <div className="search-results__group">
                      <p className="eyebrow">Skin Studies</p>
                      {results.guides.map((guide) => (
                        <Link key={guide.slug} to={`/skincare-guides/${guide.slug}`} onClick={close} className="search-text-result">
                          {guide.title} <ArrowRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                  {total > 0 && (
                    <button type="button" className="search-results__all" onClick={() => { const term = query.trim(); saveRecent(term); close(); navigate(`/search?q=${encodeURIComponent(term)}`); }}>
                      View all results for “{query.trim()}” <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
