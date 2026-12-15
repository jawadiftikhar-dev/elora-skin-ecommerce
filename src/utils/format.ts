import { CITIES, SHIPPING_METHODS } from '../config/site';
import { brand } from '../config/brand';
import type { Coupon, CartItem, Order, Product, ShippingMethod } from '../types';

export const formatPrice = (value: number): string => {
  const formatted = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(value)));
  return `${brand.currencySymbol} ${formatted}`;
};

export const formatCompactPrice = (value: number): string => {
  if (value >= 100_000) return `Rs. ${(value / 1000).toFixed(0)}k`;
  return formatPrice(value);
};

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: brand.timezone,
  }).format(new Date(iso));

export const formatDateTime = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: brand.timezone,
  }).format(new Date(iso));

export const slugify = (value: string): string =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

export const normalizePhone = (value: string): string => value.replace(/[\s()-]/g, '');

export const isValidPakistaniPhone = (value: string): boolean => {
  const normalized = normalizePhone(value);
  return /^(?:\+92|0092|0)?3\d{9}$/.test(normalized);
};

export const formatPhone = (value: string): string => {
  const normalized = normalizePhone(value);
  const local = normalized.replace(/^(?:\+92|0092)/, '0');
  if (/^03\d{9}$/.test(local)) return `${local.slice(0, 4)} ${local.slice(4, 7)}${local.slice(7)}`;
  return value;
};

export const discountPercent = (price: number, compareAt?: number): number | null => {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
};

export const getCityAreas = (city: string): string[] => CITIES.find((c) => c.name === city)?.areas ?? [];

export const getShippingMethod = (id: ShippingMethod) => SHIPPING_METHODS.find((method) => method.id === id) ?? SHIPPING_METHODS[0];

export interface PriceBreakdown {
  subtotal: number;
  discount: number;
  shipping: number;
  codFee: number;
  total: number;
  freeShippingRemaining: number;
  couponError?: string;
}

export const calculateTotals = (options: {
  subtotal: number;
  coupon?: Coupon | null;
  shippingMethod: ShippingMethod;
  paymentMethod?: string;
  freeShippingThreshold?: number;
  codFee?: number;
  shippingPrices?: { standard: number; express: number };
}): PriceBreakdown => {
  const { subtotal, coupon, shippingMethod, paymentMethod = 'cod', freeShippingThreshold = brand.freeShippingThreshold, codFee = 100, shippingPrices } = options;
  let discount = 0;
  let couponError: string | undefined;

  if (coupon) {
    if (!coupon.active) couponError = 'This code is no longer active.';
    else if (new Date(coupon.expiresAt) < new Date()) couponError = 'This code has expired.';
    else if (subtotal < coupon.minimumSubtotal) {
      couponError = `A minimum subtotal of ${formatPrice(coupon.minimumSubtotal)} is required for this code.`;
    } else if (coupon.type === 'percent') {
      discount = Math.round((subtotal * coupon.value) / 100);
    } else if (coupon.type === 'fixed') {
      discount = Math.min(subtotal, coupon.value);
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const method = getShippingMethod(shippingMethod);
  const shippingFree = afterDiscount >= freeShippingThreshold || coupon?.type === 'shipping';
  const shipping = shippingFree ? 0 : (shippingPrices?.[shippingMethod] ?? method.price);
  const cod = paymentMethod === 'cod' ? codFee : 0;
  const total = afterDiscount + shipping + cod;

  return {
    subtotal,
    discount,
    shipping,
    codFee: cod,
    total,
    freeShippingRemaining: Math.max(0, freeShippingThreshold - afterDiscount),
    couponError,
  };
};

export const cartSubtotal = (items: Array<CartItem & { product?: Product }>): number =>
  items.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0);

export const pluralize = (count: number, singular: string, plural = `${singular}s`): string =>
  `${count} ${count === 1 ? singular : plural}`;

export const initials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

export const truncate = (value: string, length: number): string =>
  value.length > length ? `${value.slice(0, length).trimEnd()}…` : value;

export const orderStatusLabel = (status: Order['status']): string =>
  ({
    pending: 'Pending',
    confirmed: 'Confirmed',
    processing: 'Processing',
    packed: 'Packed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    'return-requested': 'Return requested',
    returned: 'Returned',
  })[status];

export const orderStatusTone = (status: Order['status']): 'neutral' | 'sage' | 'gold' | 'blush' | 'danger' =>
  ({
    pending: 'gold',
    confirmed: 'sage',
    processing: 'sage',
    packed: 'sage',
    shipped: 'sage',
    delivered: 'sage',
    cancelled: 'danger',
    'return-requested': 'blush',
    returned: 'neutral',
  })[status] as 'neutral' | 'sage' | 'gold' | 'blush' | 'danger';

export const sortByLabel = (a: string, b: string) => a.localeCompare(b);

export const generateOrderReference = (): string => {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `GLV-${yy}${mm}${dd}-${suffix}`;
};

export const makeId = (prefix: string): string =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
