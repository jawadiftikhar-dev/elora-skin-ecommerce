import { create } from 'zustand';
import type { ToastMessage } from '../types';
import { makeId } from '../utils/format';

interface UIState {
  searchOpen: boolean;
  cartOpen: boolean;
  menuOpen: boolean;
  quickViewId: string | null;
  filtersOpen: boolean;
  toasts: ToastMessage[];
  openSearch: () => void;
  closeSearch: () => void;
  openCart: () => void;
  closeCart: () => void;
  setMenuOpen: (value: boolean) => void;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  setFiltersOpen: (value: boolean) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  searchOpen: false,
  cartOpen: false,
  menuOpen: false,
  quickViewId: null,
  filtersOpen: false,
  toasts: [],
  openSearch: () => set({ searchOpen: true, menuOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  openCart: () => set({ cartOpen: true, menuOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  setMenuOpen: (value) => set({ menuOpen: value }),
  openQuickView: (productId) => set({ quickViewId: productId }),
  closeQuickView: () => set({ quickViewId: null }),
  setFiltersOpen: (value) => set({ filtersOpen: value }),
  addToast: (toast) => {
    const id = makeId('toast');
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }].slice(-3) }));
    window.setTimeout(() => get().dismissToast(id), 4500);
  },
  dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));
