import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RESTAURANT_ITEMS, type RestaurantItem } from '@/data/restaurant';
import { GROCERY_PRODUCTS, type GroceryProduct } from '@/data/grocery';
import { AVAILABLE_PROMOS, type PromoCode } from './orderStore';

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  ordersCount: number;
  totalSpent: number;
  joinedAt: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  domain: 'restaurant' | 'grocery';
  itemCount: number;
}

export interface AdminPromo extends PromoCode {
  isActive: boolean;
}

interface AdminSettings {
  storeName: string;
  storeAddress: string;
  openHours: string;
  freeDeliveryThreshold: number;
  apiBaseUrl: string;
}

interface AdminState {
  menuItems: RestaurantItem[];
  groceryItems: GroceryProduct[];
  categories: AdminCategory[];
  customers: AdminCustomer[];
  promos: AdminPromo[];
  settings: AdminSettings;
  toggleMenuAvailability: (id: string) => void;
  deleteMenuItem: (id: string) => void;
  addMenuItem: (item: RestaurantItem) => void;
  deleteGroceryItem: (id: string) => void;
  updateGroceryStock: (id: string, stockCount: number) => void;
  addCategory: (name: string, domain: 'restaurant' | 'grocery') => void;
  togglePromo: (code: string) => void;
  addPromo: (promo: AdminPromo) => void;
  updateSettings: (settings: Partial<AdminSettings>) => void;
}

const INITIAL_CATEGORIES: AdminCategory[] = [
  { id: 'cat-burgers', name: 'Burgers', domain: 'restaurant', itemCount: 3 },
  { id: 'cat-pizzas', name: 'Pizzas', domain: 'restaurant', itemCount: 2 },
  { id: 'cat-fries', name: 'French Fries', domain: 'restaurant', itemCount: 2 },
  { id: 'cat-chicken', name: 'Chicken', domain: 'restaurant', itemCount: 1 },
  { id: 'cat-sandwiches', name: 'Sandwiches', domain: 'restaurant', itemCount: 1 },
  { id: 'cat-wraps', name: 'Wraps', domain: 'restaurant', itemCount: 1 },
  { id: 'cat-drinks', name: 'Drinks', domain: 'restaurant', itemCount: 3 },
  { id: 'cat-desserts', name: 'Desserts', domain: 'restaurant', itemCount: 1 },
  { id: 'cat-combos', name: 'Combos', domain: 'restaurant', itemCount: 1 },
  { id: 'cat-produce', name: 'Fresh Produce', domain: 'grocery', itemCount: 4 },
  { id: 'cat-frozen', name: 'Meat & Frozen', domain: 'grocery', itemCount: 4 },
  { id: 'cat-bakery', name: 'Bakery', domain: 'grocery', itemCount: 4 },
  { id: 'cat-essentials', name: 'Grocery Essentials', domain: 'grocery', itemCount: 4 },
];

const INITIAL_CUSTOMERS: AdminCustomer[] = [
  {
    id: 'cust-1',
    name: 'Maya Patel',
    email: 'maya@bunzo.kitchen',
    phone: '+1 555 286 9104',
    ordersCount: 12,
    totalSpent: 284.6,
    joinedAt: '2026-08-14',
  },
  {
    id: 'cust-2',
    name: 'Daniel Brooks',
    email: 'daniel.b@example.com',
    phone: '+1 555 412 3398',
    ordersCount: 7,
    totalSpent: 158.4,
    joinedAt: '2026-09-22',
  },
  {
    id: 'cust-3',
    name: 'Aisha Khan',
    email: 'aisha.k@example.com',
    phone: '+1 555 779 2041',
    ordersCount: 9,
    totalSpent: 219.9,
    joinedAt: '2026-10-05',
  },
  {
    id: 'cust-4',
    name: 'Lucas Meyer',
    email: 'lucas.m@example.com',
    phone: '+1 555 603 8812',
    ordersCount: 4,
    totalSpent: 86.2,
    joinedAt: '2026-11-18',
  },
];

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      menuItems: RESTAURANT_ITEMS,
      groceryItems: GROCERY_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      customers: INITIAL_CUSTOMERS,
      promos: AVAILABLE_PROMOS.map((p) => ({ ...p, isActive: true })),
      settings: {
        storeName: 'BUNZO — Kitchen & Neighbourhood Market',
        storeAddress: '248 Market Corner, Ember District',
        openHours: '8:00 AM – 11:00 PM Daily',
        freeDeliveryThreshold: 35,
        apiBaseUrl: 'http://localhost:3000/api',
      },

      toggleMenuAvailability: (id) =>
        set((s) => ({
          menuItems: s.menuItems.map((item) =>
            item.id === id
              ? { ...item, isPopular: !item.isPopular }
              : item,
          ),
        })),

      deleteMenuItem: (id) =>
        set((s) => ({
          menuItems: s.menuItems.filter((item) => item.id !== id),
        })),

      addMenuItem: (item) =>
        set((s) => ({
          menuItems: [item, ...s.menuItems],
        })),

      deleteGroceryItem: (id) =>
        set((s) => ({
          groceryItems: s.groceryItems.filter((item) => item.id !== id),
        })),

      updateGroceryStock: (id, stockCount) =>
        set((s) => ({
          groceryItems: s.groceryItems.map((item) => {
            if (item.id !== id) return item;
            const nextStock = Math.max(0, stockCount);
            const availability: GroceryProduct['availability'] =
              nextStock === 0 ? 'out-of-stock' : nextStock <= 8 ? 'low-stock' : 'in-stock';
            return { ...item, stockCount: nextStock, availability };
          }),
        })),

      addCategory: (name, domain) =>
        set((s) => ({
          categories: [
            ...s.categories,
            {
              id: `cat-${Date.now()}`,
              name: name.trim(),
              domain,
              itemCount: 0,
            },
          ],
        })),

      togglePromo: (code) =>
        set((s) => ({
          promos: s.promos.map((p) =>
            p.code === code ? { ...p, isActive: !p.isActive } : p,
          ),
        })),

      addPromo: (promo) =>
        set((s) => ({
          promos: [promo, ...s.promos],
        })),

      updateSettings: (partial) =>
        set((s) => ({
          settings: { ...s.settings, ...partial },
        })),
    }),
    {
      name: 'bunzo-admin-store',
    },
  ),
);
