import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Plus } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { useGroceryProductsQuery, useRestaurantItemsQuery } from '@/hooks/useBunzoData';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

export function SearchModal() {
  const { data: apiRestaurant, isError: restErr } = useRestaurantItemsQuery();
  const { data: apiGrocery, isError: grocErr } = useGroceryProductsQuery();

  const allSearchableItems: Product[] = useMemo(
    () => [...(apiRestaurant ?? []), ...(apiGrocery ?? [])],
    [apiRestaurant, apiGrocery],
  );

  const [query, setQuery] = useState('');
  const isOpen = useUIStore((s) => s.isSearchOpen);
  const closeSearch = useUIStore((s) => s.closeSearch);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);
  const addItem = useCartStore((s) => s.addItem);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSearchableItems.slice(0, 6);
    return allSearchableItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q),
    );
  }, [query, allSearchableItems]);

  const handleQuickAdd = (product: Product) => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      domain: product.domain,
      price: product.price,
      image: product.image,
      unit: product.unit,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${product.name}`,
      subtitle: product.domain === 'grocery' ? 'In Grocery Basket' : 'In Restaurant Order',
      accent: product.domain === 'grocery' ? 'green' : 'orange',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-[#33251F]/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-2xl bg-[#FFF7EB] rounded-[28px] shadow-warm-lg border border-[#E8D8BF] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E8D8BF] bg-white">
              <Search className="w-5 h-5 text-[#F47B35] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search burgers, pizzas, fries, tomatoes, olive oil..."
                className="flex-1 bg-transparent text-base text-[#33251F] placeholder:text-[#806D61] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="h-9 w-9 rounded-full bg-[#F8EBD7] hover:bg-[#EFE0C7] flex items-center justify-center text-[#33251F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[60vh] overflow-y-auto overscroll-contain p-4 space-y-2"
            >
              <div className="flex items-center justify-between px-2 pb-1">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#806D61]">
                  {query ? `Results (${results.length})` : 'Popular right now'}
                </span>
                {!query && (
                  <div className="flex gap-1.5">
                    {['Burger', 'Pizza', 'Tomato'].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#F8EBD7] hover:bg-[#F47B35] hover:text-white text-[#33251F] transition-colors cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {restErr && grocErr ? (
                <div className="py-10 text-center text-sm text-[#D94C36] font-medium">
                  Backend API is offline — start the NestJS server to search live products.
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#806D61]">
                  No cravings matched &ldquo;{query}&rdquo;. Try searching for burgers, fries, or
                  bakery!
                </div>
              ) : (
                results.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 p-2.5 rounded-2xl bg-white border border-[#EFE2CE] hover:border-[#F47B35]/40 transition-colors"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover bg-[#F8EBD7] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display font-bold text-sm text-[#33251F] truncate">
                          {item.name}
                        </h4>
                        <Badge
                          variant={item.domain === 'grocery' ? 'green' : 'orange'}
                          className="text-[10px] py-0.5 px-2"
                        >
                          {item.domain === 'grocery' ? 'Grocery' : 'Kitchen'}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#806D61] truncate">{item.shortDescription}</p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-display text-sm font-bold text-[#33251F]">
                        {formatCurrency(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item)}
                        aria-label={`Add ${item.name}`}
                        className="h-9 w-9 rounded-full bg-[#F47B35] hover:bg-[#E06620] text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
