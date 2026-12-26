import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Flame,
  LayoutGrid,
  Search,
  SlidersHorizontal,
  Star,
  Tag,
} from 'lucide-react';
import {
  RESTAURANT_CATEGORIES,
  type RestaurantCategory,
} from '@/data/restaurant';
import { useRestaurantItemsQuery } from '@/hooks/useBunzoData';
import { ProductCard } from '@/components/shop/ProductCard';
import { MenuBoardView } from '@/components/restaurant/MenuBoardView';
import { Button } from '@/components/ui/Button';
import { ApiOfflineCard, ProductGridSkeleton } from '@/components/ui/ApiStateBanner';
import { cn } from '@/lib/utils';

type QuickFilter = 'popular' | 'offer' | 'spicy' | 'under10';
type SortOption = 'recommended' | 'rating' | 'price-asc' | 'price-desc';
type ViewMode = 'board' | 'grid';

export function RestaurantPage() {
  const { data: apiItems, isLoading, isError, refetch } = useRestaurantItemsQuery();
  const restaurantItems = apiItems ?? [];

  const [viewMode, setViewMode] = useState<ViewMode>('board');
  const [category, setCategory] = useState<RestaurantCategory>('All');
  const [query, setQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<QuickFilter[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const toggleFilter = (filter: QuickFilter) => {
    setActiveFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter],
    );
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = restaurantItems.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.shortDescription.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (activeFilters.includes('popular') && !item.isPopular) return false;
      if (activeFilters.includes('offer') && !item.isSpecialOffer) return false;
      if (activeFilters.includes('spicy') && (!item.spiceLevel || item.spiceLevel < 2)) {
        return false;
      }
      if (activeFilters.includes('under10') && item.price >= 199) return false;
      return true;
    });

    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [restaurantItems, category, query, activeFilters, sortBy]);

  return (
    <div className="min-h-screen bg-[#1A110E] text-[#FFF7EB] pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Tight, Clean Menu Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/12">
          <div>
            <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-[-0.03em] leading-none">
              Food <span className="text-[#F47B35]">Menu.</span>
            </h1>
            <p className="text-sm text-[#E6D6C3]/75 mt-2">
              Order straight from the board or customize any dish.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center bg-white/8 border border-white/15 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setViewMode('board')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer',
                  viewMode === 'board'
                    ? 'bg-[#F47B35] text-white'
                    : 'text-[#FFF7EB]/75 hover:text-white',
                )}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Menu Board
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer',
                  viewMode === 'grid'
                    ? 'bg-[#F47B35] text-white'
                    : 'text-[#FFF7EB]/75 hover:text-white',
                )}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Grid
              </button>
            </div>

            <Link to="/burger-builder">
              <Button variant="primary" size="sm" className="h-9 rounded-xl">
                Build Burger
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </header>

        {/* Compact Category Rail */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {RESTAURANT_CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'relative px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 border',
                  isActive
                    ? 'text-[#1A110E] border-[#FFF4DC]'
                    : 'text-[#FFF7EB]/85 border-white/14 bg-white/6 hover:bg-white/14',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="restaurant-cat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#FFF4DC] rounded-full"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Slim Search & Filter Bar */}
        <div className="bg-[#FFF4DC] text-[#33251F] rounded-2xl p-3 shadow-warm-md flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#806D61] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white border border-[#E5D3B8] text-sm focus:outline-none focus:border-[#F47B35]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'popular' as const, label: 'Popular', icon: Star },
              { id: 'offer' as const, label: 'Offers', icon: Tag },
              { id: 'spicy' as const, label: 'Spicy', icon: Flame },
              { id: 'under10' as const, label: 'Under ₹199', icon: SlidersHorizontal },
            ].map(({ id, label, icon: Icon }) => {
              const active = activeFilters.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleFilter(id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer border',
                    active
                      ? 'bg-[#33251F] text-[#FFF7EB] border-[#33251F]'
                      : 'bg-white text-[#33251F] border-[#E5D3B8] hover:border-[#F47B35]',
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}

            <select
              aria-label="Sort menu items"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-9 px-3 rounded-xl text-xs font-semibold bg-white text-[#33251F] border border-[#E5D3B8] cursor-pointer"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>

        {/* Menu Display */}
        {isLoading ? (
          <ProductGridSkeleton count={6} />
        ) : isError ? (
          <ApiOfflineCard
            title="Unable to load Restaurant Menu"
            message="Start the Bunzo NestJS backend to fetch live dishes from PostgreSQL."
            onRetry={() => refetch()}
          />
        ) : filteredItems.length === 0 ? (
          <div className="bg-[#FFF4DC] text-[#33251F] rounded-3xl p-10 text-center">
            <h3 className="font-display text-xl font-bold mb-1">No matching dishes</h3>
            <p className="text-sm text-[#806D61] mb-4">
              Try clearing a filter or switching back to All categories.
            </p>
            <Button
              variant="dark"
              size="sm"
              onClick={() => {
                setCategory('All');
                setQuery('');
                setActiveFilters([]);
              }}
            >
              Show Full Menu
            </Button>
          </div>
        ) : viewMode === 'board' ? (
          <MenuBoardView items={filteredItems} />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filteredItems.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                detailPath={`/restaurant/${item.id}`}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
