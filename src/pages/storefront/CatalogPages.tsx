import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { ListingPage } from './ListingPage';

const activeBanner = (banners: ReturnType<typeof useCatalogStore.getState>['banners'], id: string) =>
  banners.find((banner) => banner.id === id && banner.active !== false);

export const ShopPage = () => {
  const allProducts = useCatalogStore((state) => state.products);
  const products = allProducts.filter((product) => product.status === 'published');
  const banners = useCatalogStore((state) => state.banners);
  return (
    <ListingPage
      title="The Catalogue"
      eyebrow="All formulas · 44 studies"
      description="Creams, cleansers, masks, serums and a fragrance wardrobe. Filter by texture, house, skin type or price; every formula is made to be introduced slowly."
      products={products}
      banner={activeBanner(banners, 'new-arrivals-edit')}
      breadcrumbs={[{ label: 'Shop' }]}
      meta={{ title: 'Shop All Skincare & Fragrance | Glowvia Skin', description: 'Explore 44 Glowvia Skin formulas across creams, face wash, masks, perfumes and serums. Filter by house, skin type and price.' }}
      extraMeta="Every product page includes texture, use guidance and proposed ingredient content."
    />
  );
};

export const CategoryPage = () => {
  const { slug = '' } = useParams();
  const category = useCatalogStore((state) => state.categories.find((entry) => entry.slug === slug));
  const allProducts = useCatalogStore((state) => state.products);
  const products = allProducts.filter((product) => product.category === slug && product.status === 'published');

  if (!category) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h1>Category not found</h1>
          <p>This category may have been renamed or removed in the demo admin.</p>
          <Link to="/shop" className="btn btn--solid">Shop the catalogue <ArrowRight size={15} /></Link>
        </div>
      </div>
    );
  }

  return (
    <ListingPage
      key={category.slug}
      title={category.name}
      eyebrow={`The catalogue · ${category.index}`}
      description={category.longDescription}
      products={products}
      image={category.image}
      imageAlt={category.imageAlt}
      breadcrumbs={[{ label: 'Shop', to: '/shop' }, { label: category.name }]}
      hideCategoryFilter
      meta={{ title: `${category.name} | Glowvia Skin`, description: category.description }}
      extraMeta={`${category.skinConcerns.join(' · ')} — demo catalogue content.`}
      emptyTitle={`No ${category.name.toLowerCase()} match those filters.`}
      emptyDescription="Clear a filter or browse the full category. All products are demonstration catalogue entries."
    />
  );
};
