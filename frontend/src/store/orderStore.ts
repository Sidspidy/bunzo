import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from './cartStore';

export type DeliveryMethod = 'standard' | 'express' | 'pickup';
export type PaymentMethod = 'card' | 'wallet' | 'cash';
export type OrderStatus = 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered';

export interface PromoCode {
  code: string;
  label: string;
  type: 'percent' | 'fixed' | 'shipping';
  value: number;
}

export const AVAILABLE_PROMOS: PromoCode[] = [
  { code: 'BUNZO10', label: '10% off your entire basket', type: 'percent', value: 10 },
  { code: 'FRESH100', label: '₹100 off orders above ₹499', type: 'fixed', value: 100 },
  { code: 'FREESHIP', label: 'Free neighbourhood delivery', type: 'shipping', value: 0 },
];

export function evaluatePromo(
  rawCode: string,
  subtotal: number,
): { promo: PromoCode | null; error: string | null } {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) return { promo: null, error: 'Enter a promo code first.' };
  const found = AVAILABLE_PROMOS.find((p) => p.code === normalized);
  if (!found) {
    return { promo: null, error: 'Code not recognized. Try BUNZO10, FRESH100, or FREESHIP.' };
  }
  if (found.code === 'FRESH100' && subtotal < 499) {
    return { promo: null, error: 'FRESH100 requires a minimum subtotal of ₹499.00.' };
  }
  return { promo: found, error: null };
}

export function calculateTotals(
  subtotal: number,
  deliveryMethod: DeliveryMethod,
  promo: PromoCode | null,
) {
  let baseDelivery = 0;
  if (subtotal > 0) {
    if (deliveryMethod === 'pickup') baseDelivery = 0;
    else if (deliveryMethod === 'express') baseDelivery = 49;
    else baseDelivery = subtotal >= 499 ? 0 : 39;
  }

  let discount = 0;
  let deliveryFee = baseDelivery;

  if (promo && subtotal > 0) {
    if (promo.type === 'percent') {
      discount = Math.min(subtotal, +(subtotal * (promo.value / 100)).toFixed(2));
    } else if (promo.type === 'fixed') {
      discount = Math.min(subtotal, promo.value);
    } else if (promo.type === 'shipping') {
      deliveryFee = 0;
    }
  }

  const total = Math.max(0, +(subtotal - discount + deliveryFee).toFixed(2));
  return { subtotal, discount, deliveryFee, total };
}

export interface CompletedOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  address: {
    street: string;
    apartment?: string;
    city: string;
    postalCode: string;
    instructions?: string;
  };
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  promoCode?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

interface OrderState {
  orders: CompletedOrder[];
  activePromo: PromoCode | null;
  setActivePromo: (promo: PromoCode | null) => void;
  placeOrder: (order: Omit<CompletedOrder, 'orderNumber' | 'createdAt' | 'status'>) => CompletedOrder;
  updateOrderStatus: (orderNumber: string, status: OrderStatus) => void;
  getOrderByNumber: (orderNumber: string) => CompletedOrder | undefined;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      activePromo: null,

      setActivePromo: (promo) => set({ activePromo: promo }),

      placeOrder: (payload) => {
        const suffix = Math.floor(1000 + Math.random() * 9000);
        const order: CompletedOrder = {
          ...payload,
          orderNumber: `BNZ-${new Date().getFullYear()}-${suffix}`,
          createdAt: new Date().toISOString(),
          status: 'preparing',
        };
        set((state) => ({
          orders: [order, ...state.orders],
          activePromo: null,
        }));
        return order;
      },

      updateOrderStatus: (orderNumber, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.orderNumber === orderNumber ? { ...o, status } : o,
          ),
        })),

      getOrderByNumber: (orderNumber) =>
        get().orders.find((o) => o.orderNumber === orderNumber),
    }),
    {
      name: 'bunzo-orders-store',
    },
  ),
);
