import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { ListingPage } from './ListingPage';

export const SearchPage = () => {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const [input, setInput] = useState(query);
  const allProducts = useCatalogStore((state) => state.products);
  const products = allProducts.filter((product) => product.status === 'published');

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next = new URLSearchParams(params);
    if (input.trim()) next.set('q', input.trim());
    else next.delete('q');
    setParams(next);
  };

  return (
    <ListingPage
      key={query}
      title={query ? `Search results` : 'Search Glowvia'}
      eyebrow={query ? `Looking for “${query}”` : 'The catalogue, indexed'}
      description={
        query
          ? 'Results across formulas, categories, houses and skin studies. Refine by category, house, skin type or price.'
          : 'Search 44 formulas and 21 skin studies. Try a concern, a texture, a note or a product name.'
      }
      products={query ? products : []}
      presetFilters={query ? { search: query } : {}}
      hideCategoryFilter={false}
      breadcrumbs={[{ label: 'Search' }]}
      emptyTitle="No formulas match that search yet."
      emptyDescription="Try a broader term such as “barrier”, “vitamin C”, “rose” or “oud”, or browse the full catalogue."
      meta={{ title: query ? `Search: ${query} | Glowvia Skin` : 'Search | Glowvia Skin', description: 'Search Glowvia Skin products, categories and skincare guides.' }}
      headerExtra={
        <form className="search-page-form" onSubmit={submit} role="search">
          <label htmlFor="search-page-input" className="sr-only">Search the catalogue</label>
          <input
            id="search-page-input"
            type="search"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Barrier, vitamin C, rose, oud…"
          />
          <button type="submit" className="btn btn--solid"><SearchIcon size={15} /> Search</button>
        </form>
      }
    />
  );
};
