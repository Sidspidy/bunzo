import type { RestaurantItem, RestaurantCategory, CustomizationGroup } from '@/data/restaurant';
import type { GroceryFixture, GroceryProduct, GrocerySectionId } from '@/data/grocery';
import type { PopularCategory } from '@/data/catalog';

import { useAuthStore, type AuthUser } from '@/store/authStore';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = useAuthStore.getState().accessToken;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `API request failed (${res.status})`);
  }

  return res.json() as Promise<T>;
}

const POPULAR_FILTER_BY_SLUG: Record<string, Exclude<PopularCategory, 'all'> | undefined> = {
  burgers: 'burgers',
  pizzas: 'pizzas',
  'french-fries': 'fries',
  drinks: 'drinks',
};

interface BackendRestaurantItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  chefNote?: string | null;
  price: string | number;
  originalPrice?: string | number | null;
  image: string;
  badge?: string | null;
  prepTime: string;
  calories: number;
  spiceLevel: number;
  rating: string | number;
  reviewCount: number;
  isPopular: boolean;
  isSpecialOffer: boolean;
  offerLabel?: string | null;
  ingredients?: string[];
  customizations?: CustomizationGroup[];
  pairWithSlugs?: string[];
  category: { name: string; slug: string };
}

interface BackendGrocerySection {
  id: string;
  slug: string;
  title: string;
  fixtureType: string;
  fixtureCode: string;
  subtitle: string;
  description: string;
  accent: string;
  image: string;
  subLabels?: string[];
  _count?: { products: number };
}

interface BackendGroceryProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  price: string | number;
  pricePerUnitLabel: string;
  unit: string;
  image: string;
  badge?: string | null;
  fixtureSlot: string;
  stockCount: number;
  availability: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
  rating: string | number;
  reviewCount: number;
  origin?: string | null;
  storageTip?: string | null;
  tags?: string[];
  section: { slug: string; title: string };
  category: { name: string; slug: string };
}

export interface BackendBurgerLayer {
  id: string;
  slug: string;
  name: string;
  layerType: 'BUN' | 'PATTY' | 'CHEESE' | 'VEGGIE' | 'SAUCE' | 'EXTRA';
  note?: string | null;
  price: string | number;
  calories: number;
  color: string;
  imageUrl?: string | null;
  defaultIncluded: boolean;
  isAvailable: boolean;
  sortOrder: number;
}

function mapRestaurantItem(raw: BackendRestaurantItem): RestaurantItem {
  return {
    id: raw.slug,
    name: raw.name,
    domain: 'restaurant',
    category: raw.category.name as Exclude<RestaurantCategory, 'All'>,
    popularFilter: POPULAR_FILTER_BY_SLUG[raw.category.slug],
    shortDescription: raw.shortDescription,
    chefNote: raw.chefNote ?? '',
    price: Number(raw.price),
    originalPrice: raw.originalPrice != null ? Number(raw.originalPrice) : undefined,
    image: raw.image,
    badge: raw.badge ?? undefined,
    prepTime: raw.prepTime,
    calories: raw.calories,
    spiceLevel: Math.min(3, Math.max(0, raw.spiceLevel)) as 0 | 1 | 2 | 3,
    rating: Number(raw.rating),
    reviewCount: raw.reviewCount,
    isPopular: raw.isPopular,
    isSpecialOffer: raw.isSpecialOffer,
    offerLabel: raw.offerLabel ? raw.offerLabel.replace(/\$/g, '₹') : undefined,
    ingredients: Array.isArray(raw.ingredients) ? raw.ingredients : [],
    customizations: Array.isArray(raw.customizations) ? raw.customizations : [],
    pairWithIds: Array.isArray(raw.pairWithSlugs) ? raw.pairWithSlugs : [],
  };
}

function mapGrocerySection(raw: BackendGrocerySection): GroceryFixture & { itemCount: number } {
  return {
    id: raw.slug as GrocerySectionId,
    title: raw.title,
    fixtureType: raw.fixtureType,
    fixtureCode: raw.fixtureCode,
    subtitle: raw.subtitle,
    description: raw.description,
    accent: (raw.accent as GroceryFixture['accent']) || 'green',
    image: raw.image,
    hotspot: { x: 50, y: 50 },
    subLabels: Array.isArray(raw.subLabels) ? raw.subLabels : [],
    itemCount: raw._count?.products ?? 0,
  };
}

function mapGroceryProduct(raw: BackendGroceryProduct): GroceryProduct {
  const availabilityMap: Record<BackendGroceryProduct['availability'], GroceryProduct['availability']> = {
    IN_STOCK: 'in-stock',
    LOW_STOCK: 'low-stock',
    OUT_OF_STOCK: 'out-of-stock',
  };
  return {
    id: raw.slug,
    name: raw.name,
    domain: 'grocery',
    category: raw.category.name,
    sectionId: raw.section.slug as GrocerySectionId,
    fixtureSlot: raw.fixtureSlot,
    shortDescription: raw.shortDescription,
    price: Number(raw.price),
    pricePerUnitLabel: raw.pricePerUnitLabel.replace(/\$/g, '₹'),
    unit: raw.unit,
    image: raw.image,
    badge: raw.badge ?? undefined,
    stockCount: raw.stockCount,
    availability: availabilityMap[raw.availability] ?? 'in-stock',
    rating: Number(raw.rating),
    reviewCount: raw.reviewCount,
    origin: raw.origin ?? 'Local Partner Farm',
    storageTip: raw.storageTip ?? 'Store cool and fresh.',
    tags: Array.isArray(raw.tags) ? raw.tags : [],
  };
}

export const bunzoApi = {
  async getRestaurantItems(): Promise<RestaurantItem[]> {
    const data = await apiFetch<BackendRestaurantItem[]>('/restaurant/items');
    return data.map(mapRestaurantItem);
  },

  async getRestaurantItem(slug: string): Promise<RestaurantItem> {
    const data = await apiFetch<BackendRestaurantItem>(`/restaurant/items/${slug}`);
    return mapRestaurantItem(data);
  },

  async getBurgerLayers(): Promise<BackendBurgerLayer[]> {
    return apiFetch<BackendBurgerLayer[]>('/restaurant/burger-layers');
  },

  async getGrocerySections() {
    const data = await apiFetch<BackendGrocerySection[]>('/grocery/sections');
    return data.map(mapGrocerySection);
  },

  async getGroceryProducts(): Promise<GroceryProduct[]> {
    const data = await apiFetch<BackendGroceryProduct[]>('/grocery/products');
    return data.map(mapGroceryProduct);
  },

  async getGroceryProduct(slug: string): Promise<GroceryProduct> {
    const data = await apiFetch<BackendGroceryProduct>(`/grocery/products/${slug}`);
    return mapGroceryProduct(data);
  },

  async validatePromo(code: string, subtotal: number) {
    return apiFetch<{
      code: string;
      label: string;
      type: 'PERCENT' | 'FIXED' | 'SHIPPING';
      value: string | number;
      minSubtotal: string | number;
    }>('/promotions/validate', {
      method: 'POST',
      body: JSON.stringify({ code, subtotal }),
    });
  },

  async createOrder(payload: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    street: string;
    apartment?: string;
    city: string;
    postalCode: string;
    instructions?: string;
    deliveryMethod: 'STANDARD' | 'EXPRESS' | 'PICKUP';
    paymentMethod: 'CARD' | 'WALLET' | 'CASH';
    promoCode?: string;
    items: Array<{
      productSlug: string;
      name: string;
      domain: 'RESTAURANT' | 'GROCERY';
      unitPrice: number;
      quantity: number;
      image: string;
      unit?: string;
      customization?: string[];
    }>;
  }) {
    return apiFetch<{ orderNumber: string; total: string | number; status: string }>('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Auth
  async register(payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
  }) {
    return apiFetch<{ user: AuthUser; accessToken: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async login(payload: { email: string; password: string }) {
    return apiFetch<{ user: AuthUser; accessToken: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getMe() {
    return apiFetch<AuthUser>('/auth/me');
  },

  // Profile & Addresses
  async updateProfile(payload: { fullName?: string; phone?: string }) {
    return apiFetch<AuthUser>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  async getAddresses() {
    return apiFetch<
      Array<{
        id: string;
        label: string;
        street: string;
        apartment?: string | null;
        city: string;
        postalCode: string;
        instructions?: string | null;
        isDefault: boolean;
      }>
    >('/users/me/addresses');
  },

  async addAddress(payload: {
    label: string;
    street: string;
    apartment?: string;
    city: string;
    postalCode: string;
    instructions?: string;
    isDefault?: boolean;
  }) {
    return apiFetch('/users/me/addresses', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async deleteAddress(id: string) {
    return apiFetch(`/users/me/addresses/${id}`, { method: 'DELETE' });
  },

  // Orders History
  async getMyOrders() {
    return apiFetch<
      Array<{
        id: string;
        orderNumber: string;
        status: string;
        total: string | number;
        createdAt: string;
        items: Array<{ id: string; name: string; quantity: number; domain: string }>;
      }>
    >('/orders/my-orders');
  },

  // Favorites / Likes
  async getFavorites() {
    return apiFetch<
      Array<{
        id: string;
        productSlug: string;
        domain: 'RESTAURANT' | 'GROCERY';
        createdAt: string;
      }>
    >('/favorites');
  },

  async toggleFavorite(productSlug: string, domain: 'RESTAURANT' | 'GROCERY') {
    return apiFetch<{ liked: boolean; productSlug: string }>('/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ productSlug, domain }),
    });
  },
};
