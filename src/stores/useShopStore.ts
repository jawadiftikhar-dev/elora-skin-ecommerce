import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, ShippingMethod } from '../types';

export type ThemePreference = 'light' | 'dark' | 'system';

interface ShopState {
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  recentlyViewed: string[];
  couponCode: string | null;
  theme: ThemePreference;
  lastShippingMethod: ShippingMethod;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => { ok: boolean; message: string };
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  addRecentlyViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;
  setCoupon: (code: string | null) => void;
  setTheme: (theme: ThemePreference) => void;
  setShippingMethod: (method: ShippingMethod) => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      compare: [],
      recentlyViewed: [],
      couponCode: null,
      theme: 'system',
      lastShippingMethod: 'standard',
      addToCart: (productId, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find((item) => item.productId === productId);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
                  : item,
              ),
            };
          }
          return { cart: [...state.cart, { productId, quantity: Math.min(20, quantity) }] };
        }),
      removeFromCart: (productId) =>
        set((state) => ({ cart: state.cart.filter((item) => item.productId !== productId) })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((item) => item.productId !== productId)
              : state.cart.map((item) => (item.productId === productId ? { ...item, quantity: Math.min(20, quantity) } : item)),
        })),
      clearCart: () => set({ cart: [], couponCode: null }),
      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set((state) => ({
          wishlist: exists ? state.wishlist.filter((id) => id !== productId) : [productId, ...state.wishlist],
        }));
        return !exists;
      },
      removeFromWishlist: (productId) =>
        set((state) => ({ wishlist: state.wishlist.filter((id) => id !== productId) })),
      toggleCompare: (productId) => {
        const { compare } = get();
        if (compare.includes(productId)) {
          set({ compare: compare.filter((id) => id !== productId) });
          return { ok: true, message: 'Removed from comparison.' };
        }
        if (compare.length >= 4) {
          return { ok: false, message: 'You can compare up to four products. Remove one to add another.' };
        }
        set({ compare: [...compare, productId] });
        return { ok: true, message: 'Added to comparison.' };
      },
      removeFromCompare: (productId) =>
        set((state) => ({ compare: state.compare.filter((id) => id !== productId) })),
      clearCompare: () => set({ compare: [] }),
      addRecentlyViewed: (productId) =>
        set((state) => ({
          recentlyViewed: [productId, ...state.recentlyViewed.filter((id) => id !== productId)].slice(0, 12),
        })),
      clearRecentlyViewed: () => set({ recentlyViewed: [] }),
      setCoupon: (code) => set({ couponCode: code ? code.toUpperCase().trim() : null }),
      setTheme: (theme) => set({ theme }),
      setShippingMethod: (method) => set({ lastShippingMethod: method }),
    }),
    {
      name: 'glowvia-shop-v1',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        compare: state.compare,
        recentlyViewed: state.recentlyViewed,
        couponCode: state.couponCode,
        theme: state.theme,
        lastShippingMethod: state.lastShippingMethod,
      }),
    },
  ),
);
