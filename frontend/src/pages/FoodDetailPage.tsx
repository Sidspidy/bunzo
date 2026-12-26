import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Clock,
  Flame,
  Heart,
  Plus,
  Minus,
  Check,
  ShoppingBag,
} from 'lucide-react';
import { useRestaurantItemQuery, useRestaurantItemsQuery } from '@/hooks/useBunzoData';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProductCard } from '@/components/shop/ProductCard';
import { ApiOfflineCard, ProductGridSkeleton } from '@/components/ui/ApiStateBanner';
import { formatCurrency, cn } from '@/lib/utils';

export function FoodDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: item, isLoading, isError, refetch } = useRestaurantItemQuery(id);
  const { data: allItems } = useRestaurantItemsQuery();

  const [quantity, setQuantity] = useState(1);
  const [singleChoices, setSingleChoices] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    item?.customizations.forEach((group) => {
      if (group.type === 'single' && group.choices[0]) {
        defaults[group.id] = group.choices[0].id;
      }
    });
    return defaults;
  });
  const [multiChoices, setMultiChoices] = useState<Record<string, string[]>>({});
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const favorites = useUIStore((s) => s.favorites);
  const toggleFavorite = useUIStore((s) => s.toggleFavorite);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);

  const selectedExtraDelta = useMemo(() => {
    if (!item) return 0;
    let delta = 0;
    for (const group of item.customizations) {
      if (group.type === 'single') {
        const picked = group.choices.find((c) => c.id === singleChoices[group.id]);
        if (picked) delta += picked.priceDelta;
      } else {
        const pickedIds = multiChoices[group.id] ?? [];
        for (const cid of pickedIds) {
          const picked = group.choices.find((c) => c.id === cid);
          if (picked) delta += picked.priceDelta;
        }
      }
    }
    return delta;
  }, [item, singleChoices, multiChoices]);

  const unitPrice = item ? Math.max(0, item.price + selectedExtraDelta) : 0;
  const totalPrice = unitPrice * quantity;

  const pairItems = useMemo(() => {
    if (!item || !allItems) return [];
    return item.pairWithIds
      .map((pid) => allItems.find((p) => p.id === pid))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [item, allItems]);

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
          title="Unable to load dish details"
          message="Start the Bunzo NestJS backend to fetch this menu card from PostgreSQL."
          onRetry={() => refetch()}
        />
      </section>
    );
  }

  if (!item) {
    return (
      <section className="pt-32 pb-20 min-h-[75vh] bg-[#F47B35] flex items-center justify-center">
        <div className="bg-[#FFF7EB] rounded-[30px] p-10 text-center shadow-warm-lg max-w-md mx-4">
          <h1 className="font-display text-3xl font-bold text-[#33251F] mb-2">
            Dish Not Found
          </h1>
          <p className="text-sm text-[#806D61] mb-6">
            This menu card might have rotated off the kitchen board.
          </p>
          <Link to="/restaurant">
            <Button variant="dark">
              <ArrowLeft className="w-4 h-4" />
              Back to Restaurant Menu
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.includes(item.id);

  const toggleMulti = (groupId: string, choiceId: string) => {
    setMultiChoices((prev) => {
      const current = prev[groupId] ?? [];
      return {
        ...prev,
        [groupId]: current.includes(choiceId)
          ? current.filter((c) => c !== choiceId)
          : [...current, choiceId],
      };
    });
  };

  const handleAddToCart = () => {
    const customLabels: string[] = [];
    for (const group of item.customizations) {
      if (group.type === 'single') {
        const picked = group.choices.find((c) => c.id === singleChoices[group.id]);
        if (picked) customLabels.push(picked.label);
      } else {
        const pickedIds = multiChoices[group.id] ?? [];
        for (const cid of pickedIds) {
          const picked = group.choices.find((c) => c.id === cid);
          if (picked) customLabels.push(`+ ${picked.label}`);
        }
      }
    }

    addItem({
      id: `${item.id}-${customLabels.sort().join('|')}`,
      productId: item.id,
      name: item.name,
      domain: 'restaurant',
      price: unitPrice,
      image: item.image,
      quantity,
      customization: customLabels,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${quantity}× ${item.name}`,
      subtitle: 'Freshly queued for your Bunzo Bag',
      accent: 'orange',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/restaurant"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFF7EB] hover:text-[#33251F] bg-[#33251F]/16 hover:bg-[#FFF7EB] px-4 py-2 rounded-full transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Restaurant Menu
        </Link>

        {/* Menu-Card Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Large Food Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-4 lg:sticky lg:top-28"
          >
            <div className="relative rounded-[34px] overflow-hidden border-[6px] border-[#FFF7EB] shadow-warm-lg bg-[#F8EBD7] aspect-[4/3.6]">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {item.badge && <Badge variant="white">{item.badge}</Badge>}
                {item.offerLabel && <Badge variant="red">{item.offerLabel}</Badge>}
              </div>
              <button
                type="button"
                onClick={() => toggleFavorite(item.id)}
                aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
                className={cn(
                  'absolute top-4 right-4 h-11 w-11 rounded-full flex items-center justify-center shadow-warm-md transition-all cursor-pointer',
                  isFavorite
                    ? 'bg-[#D94C36] text-white'
                    : 'bg-[#FFF7EB] text-[#33251F] hover:text-[#D94C36]',
                )}
              >
                <Heart className={cn('w-5 h-5', isFavorite && 'fill-current')} />
              </button>
            </div>

            {/* Kitchen Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#FFF7EB] rounded-2xl p-3.5 text-center shadow-warm-sm">
                <Clock className="w-4 h-4 text-[#F47B35] mx-auto mb-1" />
                <p className="font-display text-sm font-bold text-[#33251F]">{item.prepTime}</p>
                <p className="text-[11px] text-[#806D61]">Prep Time</p>
              </div>
              <div className="bg-[#FFF7EB] rounded-2xl p-3.5 text-center shadow-warm-sm">
                <Flame className="w-4 h-4 text-[#D94C36] mx-auto mb-1" />
                <p className="font-display text-sm font-bold text-[#33251F]">
                  {item.calories} kcal
                </p>
                <p className="text-[11px] text-[#806D61]">Per Serving</p>
              </div>
              <div className="bg-[#FFF7EB] rounded-2xl p-3.5 text-center shadow-warm-sm">
                <Star className="w-4 h-4 fill-[#F5B52E] text-[#F5B52E] mx-auto mb-1" />
                <p className="font-display text-sm font-bold text-[#33251F]">
                  {item.rating.toFixed(1)} ({item.reviewCount})
                </p>
                <p className="text-[11px] text-[#806D61]">Guest Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Restaurant Menu Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 bg-[#FFF7EB] rounded-[34px] p-7 sm:p-10 shadow-warm-lg border-2 border-white space-y-7"
          >
            {/* Card Header */}
            <div className="border-b-2 border-dashed border-[#E5D3B8] pb-6 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16]">
                  Bunzo Menu Card · {item.category}
                </span>
                {item.spiceLevel && item.spiceLevel > 0 ? (
                  <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#D94C36]">
                    {Array.from({ length: item.spiceLevel }).map((_, i) => (
                      <Flame key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </span>
                ) : null}
              </div>

              <div className="flex items-start justify-between gap-4">
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#33251F] leading-tight">
                  {item.name}
                </h1>
                <div className="text-right shrink-0">
                  <p className="font-display text-3xl font-bold text-[#F47B35]">
                    {formatCurrency(unitPrice)}
                  </p>
                  {item.originalPrice && (
                    <p className="text-xs text-[#806D61] line-through">
                      {formatCurrency(item.originalPrice)}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-base text-[#5C4A3F] leading-relaxed">
                {item.shortDescription}
              </p>

              <p className="text-sm italic text-[#806D61] bg-[#F8EBD7] rounded-2xl px-4 py-3 border border-[#E7D5B9]">
                Chef&apos;s note: {item.chefNote}
              </p>
            </div>

            {/* Ingredients List */}
            <div className="space-y-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#33251F]">
                What&apos;s Inside
              </h2>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5D3B8] text-xs font-medium text-[#33251F]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Customization Groups */}
            {item.customizations.length > 0 && (
              <div className="space-y-5 pt-2 border-t border-[#E8D8BF]">
                {item.customizations.map((group) => (
                  <div key={group.id} className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-[#33251F]">
                        {group.title}
                      </h3>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#806D61]">
                        {group.type === 'single' ? 'Choose 1' : 'Optional'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {group.choices.map((choice) => {
                        const isPicked =
                          group.type === 'single'
                            ? singleChoices[group.id] === choice.id
                            : (multiChoices[group.id] ?? []).includes(choice.id);

                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() =>
                              group.type === 'single'
                                ? setSingleChoices((prev) => ({ ...prev, [group.id]: choice.id }))
                                : toggleMulti(group.id, choice.id)
                            }
                            className={cn(
                              'flex items-center justify-between gap-2 px-4 py-3 rounded-2xl border-2 text-left text-sm transition-all cursor-pointer',
                              isPicked
                                ? 'bg-[#33251F] text-[#FFF7EB] border-[#33251F]'
                                : 'bg-white text-[#33251F] border-[#E8D8BF] hover:border-[#F47B35]',
                            )}
                          >
                            <span className="font-medium truncate">{choice.label}</span>
                            <span
                              className={cn(
                                'text-xs font-bold shrink-0',
                                isPicked ? 'text-[#F47B35]' : 'text-[#806D61]',
                              )}
                            >
                              {choice.priceDelta === 0
                                ? 'Incl.'
                                : `${choice.priceDelta > 0 ? '+' : ''}${formatCurrency(choice.priceDelta)}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="pt-5 border-t-2 border-dashed border-[#E5D3B8] flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="inline-flex items-center justify-between rounded-full bg-white border border-[#E5D3B8] p-1.5 min-w-[136px]">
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
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="h-9 w-9 rounded-full flex items-center justify-center text-[#33251F] hover:bg-[#F8EBD7] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                variant={added ? 'green' : 'dark'}
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                className="flex-1"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 text-[#F47B35]" />
                    Add to Bag · {formatCurrency(totalPrice)}
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Pair It With */}
        {pairItems.length > 0 && (
          <section className="mt-20 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#FFF7EB]">
              Pair It With
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pairItems.map((pair) => (
                <ProductCard
                  key={pair.id}
                  product={pair}
                  detailPath={`/restaurant/${pair.id}`}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
