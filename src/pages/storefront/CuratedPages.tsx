import { useCatalogStore } from '../../stores/useCatalogStore';
import { ListingPage } from './ListingPage';

const activeBanner = (banners: ReturnType<typeof useCatalogStore.getState>['banners'], id: string) =>
  banners.find((banner) => banner.id === id && banner.active !== false);

export const NewArrivalsPage = () => {
  const products = useCatalogStore((state) => state.products);
  const banners = useCatalogStore((state) => state.banners);
  const sorted = [...products].filter((p) => p.status === 'published').sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  return (
    <ListingPage
      title="New Arrivals"
      eyebrow="The New Edit · Recently added"
      description="The most recent additions to the Glowvia shelf, across every house. A fermented rice serum, a blue tansy cooling mask, a saffron extrait and more."
      products={sorted}
      banner={activeBanner(banners, 'new-arrivals-edit')}
      breadcrumbs={[{ label: 'New arrivals' }]}
      defaultSort="newest"
      meta={{ title: 'New Skincare & Fragrance Arrivals | Glowvia Skin', description: 'Shop the newest Glowvia Skin formulas — including fermented rice serum, blue tansy gel mask, saffron extrait and a new peptide night cream.' }}
    />
  );
};

export const BestSellersPage = () => {
  const allProducts = useCatalogStore((state) => state.products);
  const products = allProducts.filter((product) => product.bestseller && product.status === 'published');
  return (
    <ListingPage
      title="Bestsellers"
      eyebrow="Quietly repeated"
      description="The formulas this demonstration catalogue has sold most often. Chosen for texture, tolerability and the likelihood of being repurchased."
      products={products}
      breadcrumbs={[{ label: 'Bestsellers' }]}
      defaultSort="popularity"
      meta={{ title: 'Best Selling Skincare & Fragrance | Glowvia Skin', description: 'Explore Glowvia’s most-loved formulas, from the Barrier Restore cream and amino-acid cleanser to Velvet Bloom and Midnight Oud.' }}
    />
  );
};

export const TrendingPage = () => {
  const allProducts = useCatalogStore((state) => state.products);
  const products = allProducts.filter((product) => product.status === 'published');
  const trending = [...products].sort((a, b) => b.sold - a.sold).slice(0, 20);
  return (
    <ListingPage
      title="Trending Now"
      eyebrow="The current shelf"
      description="What is moving through the demonstration store this month. Trends change; barrier care remains a constant."
      products={trending}
      breadcrumbs={[{ label: 'Trending' }]}
      defaultSort="popularity"
      meta={{ title: 'Trending Skincare & Fragrance | Glowvia Skin', description: 'The most-selected Glowvia formulas in the demonstration store right now, from barrier creams to the Nocturne fragrance wardrobe.' }}
    />
  );
};

export const SalePage = () => {
  const allProducts = useCatalogStore((state) => state.products);
  const products = allProducts.filter((product) => product.compareAtPrice && product.status === 'published');
  const banners = useCatalogStore((state) => state.banners);
  return (
    <ListingPage
      title="Sale & Offers"
      eyebrow="The marked shelf"
      description="A small edit of formulas with a temporary price adjustment. No countdowns, no invented urgency — just a lower price while the demonstration offer is active."
      products={products}
      banner={activeBanner(banners, 'gifting-edit')}
      breadcrumbs={[{ label: 'Sale & offers' }]}
      presetFilters={{ onSaleOnly: true }}
      meta={{ title: 'Sale & Offers | Glowvia Skin', description: 'A small edit of Glowvia Skin formulas with temporary price adjustments. No countdowns or invented urgency.' }}
    />
  );
};
