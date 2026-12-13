import type { Coupon } from '../types';
import { formatPrice } from './format';

export const validateCoupon = (
  coupons: Coupon[],
  code: string,
  subtotal: number,
): { coupon?: Coupon; error?: string } => {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { error: 'Enter a coupon code.' };
  const coupon = coupons.find((entry) => entry.code.toUpperCase() === normalized);
  if (!coupon) return { error: 'That code was not found in the demonstration list.' };
  if (!coupon.active) return { error: 'This code is not currently active.' };
  if (new Date(coupon.expiresAt) < new Date()) return { error: 'This code has expired.' };
  if (coupon.used >= coupon.usageLimit) return { error: 'This code has reached its usage limit.' };
  if (subtotal < coupon.minimumSubtotal) {
    return { error: `A minimum subtotal of ${formatPrice(coupon.minimumSubtotal)} is required for this code.` };
  }
  return { coupon };
};
