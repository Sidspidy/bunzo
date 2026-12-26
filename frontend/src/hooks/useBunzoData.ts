import { useMutation, useQuery } from '@tanstack/react-query';
import { bunzoApi } from '@/lib/api';

export function useRestaurantItemsQuery() {
  return useQuery({
    queryKey: ['restaurant-items'],
    queryFn: () => bunzoApi.getRestaurantItems(),
  });
}

export function useRestaurantItemQuery(slug: string | undefined) {
  return useQuery({
    queryKey: ['restaurant-item', slug],
    queryFn: () => bunzoApi.getRestaurantItem(slug!),
    enabled: Boolean(slug),
  });
}

export function useBurgerLayersQuery() {
  return useQuery({
    queryKey: ['burger-layers'],
    queryFn: () => bunzoApi.getBurgerLayers(),
  });
}

export function useGrocerySectionsQuery() {
  return useQuery({
    queryKey: ['grocery-sections'],
    queryFn: () => bunzoApi.getGrocerySections(),
  });
}

export function useGroceryProductsQuery() {
  return useQuery({
    queryKey: ['grocery-products'],
    queryFn: () => bunzoApi.getGroceryProducts(),
  });
}

export function useGroceryProductQuery(slug: string | undefined) {
  return useQuery({
    queryKey: ['grocery-product', slug],
    queryFn: () => bunzoApi.getGroceryProduct(slug!),
    enabled: Boolean(slug),
  });
}

export function useCreateOrderMutation() {
  return useMutation({
    mutationFn: bunzoApi.createOrder,
  });
}
