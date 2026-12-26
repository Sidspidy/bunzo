import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ItemDomain = 'restaurant' | 'grocery';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  domain: ItemDomain;
  price: number;
  image: string;
  quantity: number;
  unit?: string;
  customization?: string[];
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getDomainItems: (domain: ItemDomain) => CartItem[];
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (incoming) => {
        const qty = incoming.quantity ?? 1;
        set((state) => {
          const existing = state.items.find((i) => i.id === incoming.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === incoming.id ? { ...i, quantity: i.quantity + qty } : i,
              ),
            };
          }
          return {
            items: [...state.items, { ...incoming, quantity: qty }],
          };
        });
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.id !== id) };
          }
          return {
            items: state.items.map((i) =>
              i.id === id ? { ...i, quantity } : i,
            ),
          };
        }),

      clearCart: () => set({ items: [] }),

      getTotalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

      getDomainItems: (domain) =>
        get().items.filter((item) => item.domain === domain),
    }),
    {
      name: 'bunzo-shared-cart',
    },
  ),
);
