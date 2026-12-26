import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useGroceryProductsQuery, useRestaurantItemsQuery } from '@/hooks/useBunzoData';
import { HERO_MEDIA, type Product } from '@/data/catalog';
import { ProductCard } from '@/components/shop/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ApiOfflineCard, ProductGridSkeleton } from '@/components/ui/ApiStateBanner';
import { cn } from '@/lib/utils';

type FilterTab = 'all' | 'restaurant' | 'grocery';

export function FavoritesPage() {
  const favorites = useUIStore((s) => s.favorites);
  const [filter, setFilter] = useState<FilterTab>('all');

  const {
    data: restItems,
    isLoading: restLoading,
    isError: restError,
    refetch: refetchRest,
  } = useRestaurantItemsQuery();
  const {
    data: grocItems,
    isLoading: grocLoading,
    isError: grocError,
    refetch: refetchGroc,
  } = useGroceryProductsQuery();

  const likedProducts: Product[] = useMemo(() => {
    const all: Product[] = [...(restItems ?? []), ...(grocItems ?? [])];
    const liked = all.filter((item) => favorites.includes(item.id));
    if (filter === 'all') return liked;
    return liked.filter((item) => item.domain === filter);
  }, [restItems, grocItems, favorites, filter]);

  const isLoading = restLoading || grocLoading;
  const isError = restError && grocError;

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Saved Cravings"
            eyebrowVariant="white"
            tone="onOrange"
            title="Your Likes."
            description="Every burger, pizza, and fresh grocery staple you tapped with a heart — ready to fly into your Bunzo Bag."
          />

          <div className="flex items-center gap-1.5 bg-[#33251F]/20 border border-white/25 rounded-full p-1.5 w-fit">
            {[
              { id: 'all' as const, label: 'All Likes' },
              { id: 'restaurant' as const, label: 'Restaurant' },
              { id: 'grocery' as const, label: 'Grocery' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  'relative px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  filter === tab.id ? 'text-[#33251F]' : 'text-[#FFF7EB] hover:text-white',
                )}
              >
                {filter === tab.id && (
                  <motion.span
                    layoutId="favorites-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#FFF7EB] rounded-full shadow-warm-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : isError ? (
          <ApiOfflineCard
            title="Unable to load your likes"
            message="Start the Bunzo NestJS backend to fetch your liked Restaurant & Grocery items."
            onRetry={() => {
              refetchRest();
              refetchGroc();
            }}
          />
        ) : likedProducts.length === 0 ? (
          <div className="bg-[#FFF7EB] rounded-[34px] p-10 sm:p-14 text-center shadow-warm-lg border-2 border-white max-w-xl mx-auto space-y-5">
            <img
              src={HERO_MEDIA.mascotLogo}
              alt="Bunzo mascot"
              className="h-36 w-auto object-contain mx-auto"
            />
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D94C36]">
              <Heart className="w-4 h-4" />
              No Likes Yet
            </div>
            <h2 className="font-display text-3xl font-bold text-[#33251F]">
              Tap a heart to save favorites!
            </h2>
            <p className="text-sm text-[#806D61]">
              Explore our Restaurant menu or Neighbourhood Grocery Shop and save the items you love
              most for quick reordering.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Link to="/restaurant">
                <Button variant="dark" size="md">
                  Explore Menu
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/grocery">
                <Button variant="green" size="md">
                  Visit Grocery Shop
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {likedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
