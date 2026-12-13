import { brand } from './brand';

export interface CityConfig {
  name: string;
  areas: string[];
}

export const CITIES: CityConfig[] = [
  {
    name: 'Islamabad',
    areas: ['F-6', 'F-7', 'F-8', 'F-10', 'F-11', 'G-6', 'G-9', 'G-11', 'E-7', 'DHA Phase I–V', 'Bahria Town', 'Other'],
  },
  {
    name: 'Rawalpindi',
    areas: ['Saddar', 'Bahria Town', 'DHA', 'Satellite Town', 'Gulraiz', 'Chaklala Scheme III', 'Others'],
  },
  {
    name: 'Lahore',
    areas: ['DHA', 'Gulberg', 'Model Town', 'Johar Town', 'Bahria Town', 'Askari', 'Cantt', 'Others'],
  },
  {
    name: 'Karachi',
    areas: ['Clifton', 'DHA', 'Gulshan-e-Iqbal', 'PECHS', 'North Nazimabad', 'Bahadurabad', 'Others'],
  },
  {
    name: 'Faisalabad',
    areas: ['Canal Road', 'Jinnah Colony', 'Gulberg', 'Peoples Colony', 'Others'],
  },
  { name: 'Multan', areas: ['Cantt', 'Gulgasht Colony', 'DHA', 'Wapda Town', 'Others'] },
  { name: 'Peshawar', areas: ['Hayatabad', 'University Town', 'Cantt', 'DHA', 'Others'] },
  { name: 'Sialkot', areas: ['Cantt', 'Paris Road', 'DHA', 'Model Town', 'Others'] },
  { name: 'Gujranwala', areas: ['Satellite Town', 'DC Colony', 'Cantt', 'Others'] },
  { name: 'Other city', areas: ['Please enter your area at checkout'] },
];

export const SHIPPING_METHODS = [
  {
    id: 'standard' as const,
    label: 'Standard delivery',
    description: 'Nationwide dispatch, 3–5 working days',
    price: brand.standardShipping,
    eta: '3–5 working days',
  },
  {
    id: 'express' as const,
    label: 'Express delivery',
    description: 'Priority dispatch, 1–2 working days in major cities',
    price: brand.expressShipping,
    eta: '1–2 working days',
  },
];

export const SITE_URL =
  import.meta.env.VITE_SITE_URL ||
  'https://jawadiftikhar-dev.github.io/elora-skin-ecommerce-template';

export const NAV_LINKS = [
  { label: 'Shop', to: '/shop', hasMenu: true },
  { label: 'Skin Studies', to: '/skincare-guides' },
  { label: 'The Houses', to: '/brands' },
  { label: 'Collections', to: '/collections' },
];

export const FOOTER_LINKS = {
  shop: [
    { label: 'Shop all', to: '/shop' },
    { label: 'New arrivals', to: '/new-arrivals' },
    { label: 'Bestsellers', to: '/best-sellers' },
    { label: 'Trending', to: '/trending' },
    { label: 'Sale & offers', to: '/sale' },
    { label: 'Collections', to: '/collections' },
  ],
  categories: [
    { label: 'Creams', to: '/category/creams' },
    { label: 'Face wash', to: '/category/face-wash' },
    { label: 'Face masks', to: '/category/face-masks' },
    { label: 'Perfumes', to: '/category/perfumes' },
    { label: 'Serums', to: '/category/serums' },
    { label: 'Brand directory', to: '/brands' },
  ],
  care: [
    { label: 'Contact us', to: '/contact' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Shipping policy', to: '/shipping-policy' },
    { label: 'Returns & refunds', to: '/return-policy' },
    { label: 'Order tracking', to: '/order-tracking' },
    { label: 'About Élora', to: '/about' },
  ],
  account: [
    { label: 'My account', to: '/account' },
    { label: 'My orders', to: '/account/orders' },
    { label: 'Wishlist', to: '/wishlist' },
    { label: 'Compare products', to: '/compare' },
    { label: 'Recently viewed', to: '/recently-viewed' },
    { label: 'Free template download', to: '/free-ecommerce-website-template' },
  { label: 'Admin demo', to: '/admin' },
  ],
};

export const ANNOUNCEMENT_MESSAGES = [
  'Complimentary delivery across Pakistan on orders over Rs. 15,000',
  'The Monsoon Reset edit has arrived — barrier care for humid days',
  'Use code ELORA10 for 10% off your first completed ritual',
];

export const DEMO_CREDENTIALS = {
  customer: { email: 'customer@elora.example', password: 'demo1234' },
  admin: { email: 'admin@elora.example', password: 'demo1234' },
};

export const GUIDES_PAGE_SIZE = 9;
export const PRODUCTS_PAGE_SIZE = 12;

export const POLICY_UPDATED_AT = '2026-01-15';
