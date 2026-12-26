import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { type GrocerySectionId } from '@/data/grocery';
import { useGroceryProductsQuery, useGrocerySectionsQuery } from '@/hooks/useBunzoData';
import { PhysicalFixtureShelf } from '@/components/grocery/PhysicalFixtureShelf';
import { GroceryProductCard } from '@/components/grocery/GroceryProductCard';
import { ApiOfflineCard, ProductGridSkeleton } from '@/components/ui/ApiStateBanner';
import { cn } from '@/lib/utils';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function GroceryPage() {
  const {
    data: apiProducts,
    isLoading: productsLoading,
    isError: productsError,
    refetch: refetchProducts,
  } = useGroceryProductsQuery();
  const {
    data: apiSections,
    isLoading: sectionsLoading,
    isError: sectionsError,
    refetch: refetchSections,
  } = useGrocerySectionsQuery();

  const groceryProducts = apiProducts ?? [];
  const groceryFixtures = apiSections ?? [];
  const isLoading = productsLoading || sectionsLoading;
  const isError = productsError || sectionsError;

  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('section') as GrocerySectionId | 'all' | null;

  const [activeSection, setActiveSection] = useState<'all' | GrocerySectionId>(
    initialParam || 'all',
  );
  const [query, setQuery] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const isFiltering = query.trim().length > 0 || onlyInStock || sortBy !== 'featured';

  const selectSection = (id: 'all' | GrocerySectionId) => {
    setActiveSection(id);
    if (id === 'all') setSearchParams({}, { replace: true });
    else setSearchParams({ section: id }, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = groceryProducts.filter((p) => {
      if (activeSection !== 'all' && p.sectionId !== activeSection) return false;
      if (onlyInStock && p.availability !== 'in-stock') return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [groceryProducts, activeSection, query, onlyInStock, sortBy]);

  const visibleFixtures = useMemo(() => {
    if (activeSection === 'all') return groceryFixtures;
    return groceryFixtures.filter((f) => f.id === activeSection);
  }, [groceryFixtures, activeSection]);

  return (
    <div className="min-h-screen bg-[#1F2E1C] text-[#FFF7EB] pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Clean, Tight Editorial Market Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/12">
          <div>
            <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-[-0.03em] leading-none">
              Bunzo <span className="text-[#9FD08B]">Market.</span>
            </h1>
            <p className="text-sm text-[#E6EFE0]/75 mt-2">
              Fresh produce crates, glass-door freezer, bakery racks &amp; pantry shelves.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => selectSection('all')}
              className={cn(
                'px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border',
                activeSection === 'all'
                  ? 'bg-[#FFF4DC] text-[#1F2E1C] border-white'
                  : 'bg-white/8 text-[#FFF7EB] border-white/15 hover:bg-white/16',
              )}
            >
              All Aisles
            </button>
            {groceryFixtures.map((fixture) => (
              <button
                key={fixture.id}
                type="button"
                onClick={() => selectSection(fixture.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border',
                  activeSection === fixture.id
                    ? 'bg-[#FFF4DC] text-[#1F2E1C] border-white'
                    : 'bg-white/8 text-[#FFF7EB] border-white/15 hover:bg-white/16',
                )}
              >
                {fixture.title}
              </button>
            ))}
          </div>
        </header>

        {/* Slim Search & Filter Toolbar */}
        <div className="bg-[#FFF4DC] text-[#33251F] rounded-2xl p-3 shadow-warm-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#806D61] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tomatoes, salmon, buns, olive oil..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white border border-[#E5D3B8] text-sm focus:outline-none focus:border-[#7DA76C]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyInStock((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-semibold cursor-pointer border transition-colors',
                onlyInStock
                  ? 'bg-[#7DA76C] text-white border-[#7DA76C]'
                  : 'bg-white text-[#33251F] border-[#E5D3B8] hover:border-[#7DA76C]',
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              In Stock
            </button>

            <select
              aria-label="Sort grocery products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 rounded-xl text-xs font-semibold bg-white text-[#33251F] border border-[#E5D3B8] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>

        {/* Store Aisles Content */}
        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : isError ? (
          <ApiOfflineCard
            title="Bunzo Market is offline"
            message="Start the NestJS backend to load live shelves and products from PostgreSQL."
            onRetry={() => {
              refetchSections();
              refetchProducts();
            }}
          />
        ) : isFiltering ? (
          filteredProducts.length === 0 ? (
            <div className="bg-[#FFF4DC] text-[#33251F] rounded-3xl p-10 text-center">
              <p className="font-display text-xl font-bold mb-1">No matching items</p>
              <p className="text-sm text-[#806D61]">Try clearing your search or stock filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <GroceryProductCard key={product.id} product={product} />
              ))}
            </div>
          )
        ) : (
          /* Real Physical Store Fixtures — Stacked Cleanly Like Walking Down the Market Aisle */
          <div className="space-y-8 pt-2">
            {visibleFixtures.map((fixture) => {
              const items = groceryProducts.filter((p) => p.sectionId === fixture.id);
              return (
                <PhysicalFixtureShelf
                  key={fixture.id}
                  sectionId={fixture.id}
                  title={fixture.title}
                  fixtureCode={fixture.fixtureCode}
                  products={items}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
