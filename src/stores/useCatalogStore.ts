import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products as seedProducts } from '../data/products';
import { categories as seedCategories } from '../data/categories';
import { brands as seedBrands } from '../data/brands';
import { collections as seedCollections } from '../data/collections';
import { guides as seedGuides } from '../data/guides';
import { banners as seedBanners } from '../data/banners';
import { coupons as seedCoupons, discounts as seedDiscounts, seedSettings } from '../data/seed';
import type {
  AdminSettings,
  Banner,
  Brand,
  Category,
  Collection,
  Coupon,
  Discount,
  Product,
  ProductStatus,
  SkincareGuide,
} from '../types';
import { makeId, slugify } from '../utils/format';

export type ProductInput = {
  name: string;
  subtitle: string;
  category: string;
  brandSlug: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  inventory: number;
  size: string;
  description: string[];
  benefits: string[];
  ingredients: string[];
  howToUse: string;
  texture: string;
  skinTypes: Product['skinTypes'];
  image1: string;
  image2?: string;
  notes?: string[];
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  status: ProductStatus;
  seoTitle: string;
  seoDescription: string;
};

interface CatalogState {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  collections: Collection[];
  guides: SkincareGuide[];
  banners: Banner[];
  coupons: Coupon[];
  discounts: Discount[];
  settings: AdminSettings;
  createProduct: (input: ProductInput) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  setProductStatus: (id: string, status: ProductStatus) => void;
  updateStock: (id: string, inventory: number) => void;
  decrementStock: (items: Array<{ productId: string; quantity: number }>) => void;
  createCategory: (input: Omit<Category, 'index'>) => void;
  updateCategory: (slug: string, patch: Partial<Category>) => void;
  deleteCategory: (slug: string) => void;
  createBrand: (input: Omit<Brand, 'number'>) => void;
  updateBrand: (slug: string, patch: Partial<Brand>) => void;
  deleteBrand: (slug: string) => void;
  createCoupon: (input: Omit<Coupon, 'id' | 'used'>) => void;
  updateCoupon: (id: string, patch: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;
  createDiscount: (input: Omit<Discount, 'id'>) => void;
  updateDiscount: (id: string, patch: Partial<Discount>) => void;
  deleteDiscount: (id: string) => void;
  createBanner: (input: Omit<Banner, 'id'>) => void;
  updateBanner: (id: string, patch: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  createCollection: (input: Collection) => void;
  updateCollection: (slug: string, patch: Partial<Collection>) => void;
  deleteCollection: (slug: string) => void;
  createGuide: (input: SkincareGuide) => void;
  updateGuide: (slug: string, patch: Partial<SkincareGuide>) => void;
  deleteGuide: (slug: string) => void;
  updateSettings: (patch: Partial<AdminSettings>) => void;
  resetCatalog: () => void;
}

const uniqueSlug = (name: string, existing: string[]): string => {
  const base = slugify(name) || 'untitled';
  if (!existing.includes(base)) return base;
  let index = 2;
  while (existing.includes(`${base}-${index}`)) index += 1;
  return `${base}-${index}`;
};

const relatedFor = (product: Product, products: Product[], slug: string): string[] =>
  products
    .filter((p) => p.category === product.category && p.slug !== slug)
    .slice(0, 4)
    .map((p) => p.slug);

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set, get) => ({
      products: seedProducts,
      categories: seedCategories,
      brands: seedBrands,
      collections: seedCollections,
      guides: seedGuides,
      banners: seedBanners.map((b) => ({ ...b, active: true })),
      coupons: seedCoupons,
      discounts: seedDiscounts,
      settings: seedSettings,
      createProduct: (input) => {
        const existing = get().products;
        const slug = uniqueSlug(input.name, existing.map((product) => product.slug));
        const image2 = input.image2?.trim() || input.image1;
        const product: Product = {
          id: makeId('product'),
          slug,
          name: input.name,
          subtitle: input.subtitle,
          category: input.category,
          brandSlug: input.brandSlug,
          price: input.price,
          compareAtPrice: input.compareAtPrice,
          sku: input.sku || `GLV-${Date.now().toString().slice(-6)}`,
          inventory: input.inventory,
          size: input.size,
          description: input.description,
          benefits: input.benefits,
          ingredients: input.ingredients,
          howToUse: input.howToUse,
          texture: input.texture,
          skinTypes: input.skinTypes,
          gallery: [
            { src: input.image1, alt: `${input.name} — studio packshot`, label: 'Packshot' },
            { src: image2, alt: `${input.name} — detail view`, label: 'Detail' },
          ],
          rating: 0,
          reviewCount: 0,
          sold: 0,
          createdAt: new Date().toISOString().slice(0, 10),
          featured: input.featured,
          bestseller: input.bestseller,
          newArrival: input.newArrival,
          status: input.status,
          seo: { title: input.seoTitle, description: input.seoDescription },
          relatedProducts: [],
          notes: input.notes,
        };
        product.relatedProducts = relatedFor(product, existing, slug);
        set({ products: [product, ...existing] });
        return product;
      },
      updateProduct: (id, patch) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id
              ? {
                  ...product,
                  ...patch,
                  slug: patch.name ? uniqueSlug(patch.name, state.products.filter((p) => p.id !== id).map((p) => p.slug)) : product.slug,
                }
              : product,
          ),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        })),
      setProductStatus: (id, status) =>
        set((state) => ({
          products: state.products.map((product) => (product.id === id ? { ...product, status } : product)),
        })),
      updateStock: (id, inventory) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, inventory: Math.max(0, inventory) } : product,
          ),
        })),
      decrementStock: (items) =>
        set((state) => ({
          products: state.products.map((product) => {
            const item = items.find((entry) => entry.productId === product.id);
            return item ? { ...product, inventory: Math.max(0, product.inventory - item.quantity) } : product;
          }),
        })),
      createCategory: (input) =>
        set((state) => {
          const index = String(state.categories.length + 1).padStart(2, '0');
          return { categories: [...state.categories, { ...input, index }] };
        }),
      updateCategory: (slug, patch) =>
        set((state) => ({
          categories: state.categories.map((category) => (category.slug === slug ? { ...category, ...patch } : category)),
        })),
      deleteCategory: (slug) =>
        set((state) => ({ categories: state.categories.filter((category) => category.slug !== slug) })),
      createBrand: (input) =>
        set((state) => ({
          brands: [...state.brands, { ...input, number: `House ${String(state.brands.length + 1).padStart(2, '0')}` }],
        })),
      updateBrand: (slug, patch) =>
        set((state) => ({
          brands: state.brands.map((brand) => (brand.slug === slug ? { ...brand, ...patch } : brand)),
        })),
      deleteBrand: (slug) => set((state) => ({ brands: state.brands.filter((brand) => brand.slug !== slug) })),
      createCoupon: (input) =>
        set((state) => ({ coupons: [{ ...input, id: makeId('coupon'), used: 0 }, ...state.coupons] })),
      updateCoupon: (id, patch) =>
        set((state) => ({
          coupons: state.coupons.map((coupon) => (coupon.id === id ? { ...coupon, ...patch } : coupon)),
        })),
      deleteCoupon: (id) => set((state) => ({ coupons: state.coupons.filter((coupon) => coupon.id !== id) })),
      createDiscount: (input) =>
        set((state) => ({ discounts: [{ ...input, id: makeId('discount') }, ...state.discounts] })),
      updateDiscount: (id, patch) =>
        set((state) => ({
          discounts: state.discounts.map((discount) => (discount.id === id ? { ...discount, ...patch } : discount)),
        })),
      deleteDiscount: (id) => set((state) => ({ discounts: state.discounts.filter((discount) => discount.id !== id) })),
      createBanner: (input) =>
        set((state) => ({ banners: [...state.banners, { ...input, id: makeId('banner'), active: true }] })),
      updateBanner: (id, patch) =>
        set((state) => ({
          banners: state.banners.map((banner) => (banner.id === id ? { ...banner, ...patch } : banner)),
        })),
      deleteBanner: (id) => set((state) => ({ banners: state.banners.filter((banner) => banner.id !== id) })),
      createCollection: (input) => set((state) => ({ collections: [input, ...state.collections] })),
      updateCollection: (slug, patch) =>
        set((state) => ({
          collections: state.collections.map((collection) =>
            collection.slug === slug ? { ...collection, ...patch } : collection,
          ),
        })),
      deleteCollection: (slug) =>
        set((state) => ({ collections: state.collections.filter((collection) => collection.slug !== slug) })),
      createGuide: (input) => set((state) => ({ guides: [input, ...state.guides] })),
      updateGuide: (slug, patch) =>
        set((state) => ({
          guides: state.guides.map((guide) => (guide.slug === slug ? { ...guide, ...patch } : guide)),
        })),
      deleteGuide: (slug) => set((state) => ({ guides: state.guides.filter((guide) => guide.slug !== slug) })),
      updateSettings: (patch) => set((state) => ({ settings: { ...state.settings, ...patch } })),
      resetCatalog: () =>
        set({
          products: seedProducts,
          categories: seedCategories,
          brands: seedBrands,
          collections: seedCollections,
          guides: seedGuides,
          banners: seedBanners.map((b) => ({ ...b, active: true })),
          coupons: seedCoupons,
          discounts: seedDiscounts,
          settings: seedSettings,
        }),
    }),
    {
      name: 'glowvia-catalog-v3',
      version: 3,
    },
  ),
);

export const useProducts = () => useCatalogStore((state) => state.products);
export const useCategories = () => useCatalogStore((state) => state.categories);
export const useBrands = () => useCatalogStore((state) => state.brands);
