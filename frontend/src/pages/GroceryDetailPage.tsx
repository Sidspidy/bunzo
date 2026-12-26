import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBasket,
  Sprout,
  Star,
  ThermometerSnowflake,
} from 'lucide-react';
import {
  useGroceryProductQuery,
  useGroceryProductsQuery,
  useGrocerySectionsQuery,
} from '@/hooks/useBunzoData';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GroceryProductCard } from '@/components/grocery/GroceryProductCard';
import { ApiOfflineCard, ProductGridSkeleton } from '@/components/ui/ApiStateBanner';
import { formatCurrency, cn } from '@/lib/utils';

export function GroceryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError, refetch } = useGroceryProductQuery(id);
  const { data: allProducts } = useGroceryProductsQuery();
  const { data: allSections } = useGrocerySectionsQuery();
  const fixture = product ? allSections?.find((s) => s.id === product.sectionId) : undefined;

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const favorites = useUIStore((s) => s.favorites);
  const toggleFavorite = useUIStore((s) => s.toggleFavorite);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);

  const related = useMemo(() => {
    if (!product || !allProducts) return [];
    return allProducts.filter(
      (p) => p.sectionId === product.sectionId && p.id !== product.id,
    );
  }, [product, allProducts]);

  if (isLoading) {
    return (
      <section className="pt-32 pb-20 min-h-[75vh] bg-[#F47B35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductGridSkeleton count={2} />
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="pt-32 pb-20 min-h-[75vh] bg-[#F47B35] flex items-center justify-center px-4">
        <ApiOfflineCard
          title="Unable to load grocery item"
          message="Start the Bunzo NestJS backend to fetch live shelf data from PostgreSQL."
          onRetry={() => refetch()}
        />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="pt-32 pb-20 min-h-[75vh] bg-[#F47B35] flex items-center justify-center">
        <div className="bg-[#FFF7EB] rounded-[30px] p-10 text-center shadow-warm-lg max-w-md mx-4">
          <h1 className="font-display text-3xl font-bold text-[#33251F] mb-2">
            Item Not Found
          </h1>
          <p className="text-sm text-[#806D61] mb-6">
            This grocery staple may have moved to another shelf or sold out for today.
          </p>
          <Link to="/grocery">
            <Button variant="green">
              <ArrowLeft className="w-4 h-4" />
              Back to Grocery Shop
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.includes(product.id);

  const handleAdd = () => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      domain: 'grocery',
      price: product.price,
      image: product.image,
      unit: product.unit,
      quantity,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${quantity}× ${product.name}`,
      subtitle: `${product.fixtureSlot} · Grocery Basket`,
      accent: 'green',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to={`/grocery?section=${product.sectionId}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFF7EB] hover:text-[#33251F] bg-[#33251F]/16 hover:bg-[#FFF7EB] px-4 py-2 rounded-full transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {fixture?.title ?? 'Grocery Shop'}
        </Link>

        {/* Clean Product Detail Panel */}
        <div className="bg-[#FFF7EB] rounded-[36px] p-6 sm:p-10 shadow-warm-lg border-2 border-white grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 relative rounded-[28px] overflow-hidden bg-[#F8EBD7] aspect-[4/3.6] shadow-warm-md"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.badge && <Badge variant="green">{product.badge}</Badge>}
              <Badge variant="white" className="text-[#33251F]">
                <MapPin className="w-3.5 h-3.5 text-[#7DA76C]" />
                {product.fixtureSlot}
              </Badge>
            </div>
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              className={cn(
                'absolute top-4 right-4 h-11 w-11 rounded-full flex items-center justify-center shadow-warm-md transition-all cursor-pointer',
                isFavorite
                  ? 'bg-[#D94C36] text-white'
                  : 'bg-white text-[#33251F] hover:text-[#D94C36]',
              )}
            >
              <Heart className={cn('w-5 h-5', isFavorite && 'fill-current')} />
            </button>
          </motion.div>

          {/* Right: Clean Pantry Specification */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 border-b border-[#E5D3B8] pb-6">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5F884E]">
                  {fixture?.fixtureType} · {product.category}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#33251F]">
                  <Star className="w-4 h-4 fill-[#F5B52E] text-[#F5B52E]" />
                  {product.rating.toFixed(1)}
                  <span className="text-xs text-[#806D61] font-normal">
                    ({product.reviewCount} reviews)
                  </span>
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#33251F] leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="font-display text-4xl font-bold text-[#5F884E]">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-sm font-medium text-[#806D61]">
                  {product.unit} · ({product.pricePerUnitLabel})
                </span>
              </div>

              <p className="text-base text-[#5C4A3F] leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Availability & Origin Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-white rounded-2xl p-4 border border-[#E7D5B9] flex items-start gap-3">
                <Sprout className="w-5 h-5 text-[#7DA76C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#806D61]">
                    Source / Origin
                  </p>
                  <p className="text-sm font-semibold text-[#33251F] mt-0.5">
                    {product.origin}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#E7D5B9] flex items-start gap-3">
                <ThermometerSnowflake className="w-5 h-5 text-[#5F884E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#806D61]">
                    Storage Tip
                  </p>
                  <p className="text-xs text-[#5C4A3F] mt-0.5 leading-relaxed">
                    {product.storageTip}
                  </p>
                </div>
              </div>
            </div>

            {/* Available Quantity Indicator */}
            <div className="flex items-center justify-between bg-[#7DA76C]/12 border border-[#7DA76C]/28 rounded-2xl px-4 py-3">
              <span className="text-sm font-semibold text-[#416534]">
                Available in store right now
              </span>
              <span className="font-display text-sm font-bold text-[#33251F]">
                {product.stockCount} units in stock
              </span>
            </div>

            {/* Quantity & Add to Basket */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <div className="inline-flex items-center justify-between rounded-full bg-white border border-[#E5D3B8] p-1.5 min-w-[140px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="h-9 w-9 rounded-full flex items-center justify-center text-[#33251F] hover:bg-[#F8EBD7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-display text-lg font-bold text-[#33251F]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                  aria-label="Increase quantity"
                  className="h-9 w-9 rounded-full flex items-center justify-center text-[#33251F] hover:bg-[#F8EBD7] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant={added ? 'dark' : 'green'}
                size="lg"
                fullWidth
                onClick={handleAdd}
                className="flex-1"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Basket
                  </>
                ) : (
                  <>
                    <ShoppingBasket className="w-5 h-5" />
                    Add to Basket · {formatCurrency(product.price * quantity)}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* More From This Fixture */}
        {related.length > 0 && (
          <section className="mt-16 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#FFF7EB]">
              More From {fixture?.title ?? 'This Shelf'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <GroceryProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
