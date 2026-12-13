export type CategorySlug = 'creams' | 'face-wash' | 'face-masks' | 'perfumes' | 'serums';

export type SkinType = 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal' | 'all';

export type ProductStatus = 'published' | 'draft' | 'archived';

export type ShippingMethod = 'standard' | 'express';

export type PaymentStatus = 'unpaid' | 'paid-demo' | 'refunded-demo';

export interface ProductImage {
  src: string;
  alt: string;
  label: 'Packshot' | 'Texture' | 'Detail' | 'Ritual';
  position?: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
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
  skinTypes: SkinType[];
  gallery: ProductImage[];
  rating: number;
  reviewCount: number;
  sold: number;
  createdAt: string;
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  status: ProductStatus;
  seo: SeoMeta;
  relatedProducts: string[];
  notes?: string[];
}

export interface Category {
  slug: string;
  name: string;
  index: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  accent: 'sage' | 'blush' | 'sand' | 'forest' | 'paper';
  skinConcerns: string[];
}

export interface Brand {
  slug: string;
  name: string;
  label: string;
  number: string;
  tagline: string;
  description: string;
  story: string[];
  image: string;
  imageAlt: string;
  categories: string[];
  signatureIngredients: string[];
  philosophy: string;
  featuredProductSlugs: string[];
  accent: string;
}

export interface Collection {
  slug: string;
  name: string;
  index: string;
  tagline: string;
  description: string;
  editorial: string;
  image: string;
  productSlugs: string[];
  bannerId: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface SkincareGuide {
  slug: string;
  title: string;
  subtitle: string;
  topic: string;
  readTime: number;
  image: string;
  imageAlt: string;
  publishedAt: string;
  intro: string;
  sections: GuideSection[];
  relatedProductSlugs: string[];
  relatedGuideSlugs: string[];
  seo: SeoMeta;
}

export type BannerPlacement =
  | 'home-hero'
  | 'home-feature'
  | 'home-campaign'
  | 'category'
  | 'collection'
  | 'shop'
  | 'guides'
  | 'about'
  | 'offers';

export interface Banner {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  body: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  tone: 'light' | 'dark';
  placement: BannerPlacement[];
  ratio: 'portrait' | 'landscape' | 'wide';
  align: 'left' | 'right' | 'center';
  active?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

export interface Address {
  id: string;
  customerId?: string;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  area: string;
  street: string;
  building?: string;
  postalCode?: string;
  instructions?: string;
  isDefault: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  joinedAt: string;
  status: 'active' | 'inactive';
  ordersCount: number;
  totalSpent: number;
  role: 'customer' | 'admin';
  notes?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'return-requested'
  | 'returned';

export interface OrderTimelineEvent {
  status: OrderStatus;
  at: string;
  note: string;
}

export interface Order {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  total: number;
  couponCode?: string;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  shippingAddress: Address;
  shippingMethod: ShippingMethod;
  createdAt: string;
  timeline: OrderTimelineEvent[];
  notes?: string;
  isDemo: true;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  status: 'published' | 'pending' | 'hidden';
  isDemo: true;
}

export type CouponType = 'percent' | 'fixed' | 'shipping';

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: CouponType;
  value: number;
  minimumSubtotal: number;
  active: boolean;
  expiresAt: string;
  usageLimit: number;
  used: number;
}

export interface Discount {
  id: string;
  name: string;
  type: 'category' | 'brand' | 'collection' | 'product';
  target: string;
  percentage: number;
  active: boolean;
  startsAt: string;
  endsAt: string;
}

export interface ReturnRequest {
  id: string;
  orderId: string;
  customerId: string;
  reason: string;
  note: string;
  status: 'requested' | 'approved' | 'rejected' | 'received';
  createdAt: string;
}

export interface AdminSettings {
  storeName: string;
  supportEmail: string;
  supportPhone: string;
  freeShippingThreshold: number;
  standardShipping: number;
  expressShipping: number;
  codEnabled: boolean;
  codFee: number;
  bankTransferEnabled: boolean;
  announcementMessages: string[];
  maintenanceMode: boolean;
  currency: string;
  timezone: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  city: string;
  product: string;
  isDemo: true;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'error' | 'info';
}

export interface ProductFilters {
  category: string[];
  brand: string[];
  skinType: string[];
  priceMin: number;
  priceMax: number;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  search: string;
}

export type SortKey = 'featured' | 'popularity' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
