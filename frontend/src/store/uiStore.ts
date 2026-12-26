import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  accent?: 'orange' | 'green' | 'red';
}

export interface FlyingItem {
  id: string;
  image: string;
  startX: number;
  startY: number;
  accent: 'orange' | 'green';
}

interface UIState {
  isCartOpen: boolean;
  isSearchOpen: boolean;
  favorites: string[];
  cartPulse: number;
  toasts: ToastMessage[];
  flyingItems: FlyingItem[];
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleFavorite: (productId: string) => void;
  triggerCartPulse: () => void;
  launchFlyToCart: (item: Omit<FlyingItem, 'id'>) => void;
  removeFlyingItem: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isCartOpen: false,
      isSearchOpen: false,
      favorites: ['double-smash-royal'],
      cartPulse: 0,
      toasts: [],
      flyingItems: [],

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),

      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),

      toggleFavorite: (productId) =>
        set((s) => {
          const exists = s.favorites.includes(productId);
          return {
            favorites: exists
              ? s.favorites.filter((id) => id !== productId)
              : [...s.favorites, productId],
          };
        }),

      triggerCartPulse: () => set((s) => ({ cartPulse: s.cartPulse + 1 })),

      launchFlyToCart: (item) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((s) => ({
          flyingItems: [...s.flyingItems.slice(-4), { ...item, id }],
        }));
      },

      removeFlyingItem: (id) =>
        set((s) => ({
          flyingItems: s.flyingItems.filter((f) => f.id !== id),
        })),

      pushToast: (toast) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((s) => ({
          toasts: [...s.toasts.slice(-2), { ...toast, id }],
        }));
        window.setTimeout(() => {
          set((s) => ({
            toasts: s.toasts.filter((t) => t.id !== id),
          }));
        }, 3200);
      },

      dismissToast: (id) =>
        set((s) => ({
          toasts: s.toasts.filter((t) => t.id !== id),
        })),
    }),
    {
      name: 'bunzo-ui-preferences',
      partialize: (state) => ({ favorites: state.favorites }),
    },
  ),
);
