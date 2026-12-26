import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Flame, Plus, Star } from 'lucide-react';
import type { RestaurantItem } from '@/data/restaurant';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { cn, formatCurrency } from '@/lib/utils';

interface MenuBoardViewProps {
  items: RestaurantItem[];
}

export function MenuBoardView({ items }: MenuBoardViewProps) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const launchFlyToCart = useUIStore((s) => s.launchFlyToCart);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);

  const groupedCategories = useMemo(() => {
    const map = new Map<string, RestaurantItem[]>();
    for (const item of items) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries()).map(([category, list]) => ({
      category,
      items: list,
      featureImage: list[0]?.image,
    }));
  }, [items]);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>, item: RestaurantItem) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    launchFlyToCart({
      image: item.image,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      accent: 'orange',
    });
    addItem({
      id: item.id,
      productId: item.id,
      name: item.name,
      domain: 'restaurant',
      price: item.price,
      image: item.image,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${item.name}`,
      subtitle: 'Placed on your Food Tray',
      accent: 'orange',
    });
    setAddedId(item.id);
    window.setTimeout(() => setAddedId(null), 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-10">
      {groupedCategories.map((group, idx) => {
        const isImageTopLeft = idx % 2 === 0;
        return (
          <motion.article
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: (idx % 2) * 0.08 }}
            className="relative bg-[#FFF4DC] text-[#33251F] rounded-[34px] p-6 sm:p-8 shadow-warm-lg border-2 border-[#FFF7EB]/80 overflow-visible"
          >
            {/* Subtle warm inner hairline frame */}
            <div
              className={cn(
                'flex flex-col sm:flex-row gap-6 items-start',
                !isImageTopLeft && 'sm:flex-row-reverse',
              )}
            >
              {/* Circular Overlapping Bowl Photo */}
              <div className="shrink-0 mx-auto sm:mx-0">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-[6px] border-[#33251F] shadow-warm-md bg-[#33251F]">
                  {group.featureImage && (
                    <img
                      src={group.featureImage}
                      alt={group.category}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  )}
                </div>
              </div>

              {/* Category Heading + Hairline Dish Rows */}
              <div className="flex-1 min-w-0 w-full">
                <div className="flex items-end justify-between gap-3 pb-2.5 mb-3 border-b-2 border-[#33251F]">
                  <h2 className="font-display text-3xl sm:text-[34px] font-bold tracking-[-0.03em] leading-none text-[#33251F]">
                    {group.category}
                    <span className="text-[#F47B35]">.</span>
                  </h2>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#806D61] shrink-0">
                    Price · Add
                  </span>
                </div>

                <ul className="divide-y divide-[#33251F]/16">
                  {group.items.map((item) => {
                    const isAdded = addedId === item.id;
                    return (
                      <li
                        key={item.id}
                        className="py-3 flex items-center justify-between gap-3 group/row"
                      >
                        <Link
                          to={`/restaurant/${item.id}`}
                          className="min-w-0 flex-1 flex flex-col"
                        >
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-display text-base font-bold text-[#33251F] group-hover/row:text-[#F47B35] transition-colors truncate">
                              {item.name}
                            </span>
                            {item.spiceLevel && item.spiceLevel >= 2 ? (
                              <Flame className="w-3.5 h-3.5 text-[#D94C36] shrink-0" />
                            ) : null}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-[#806D61] mt-0.5">
                            <span className="inline-flex items-center gap-0.5 font-semibold text-[#5C4A3F]">
                              <Star className="w-3 h-3 fill-[#F5B52E] text-[#F5B52E]" />
                              {item.rating.toFixed(1)}
                            </span>
                            <span>·</span>
                            <span>{item.prepTime}</span>
                            {item.badge && (
                              <>
                                <span>·</span>
                                <span className="font-bold text-[#C65214]">{item.badge}</span>
                              </>
                            )}
                          </div>
                        </Link>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <div className="text-right">
                            <span className="font-display text-base sm:text-lg font-bold text-[#33251F]">
                              {formatCurrency(item.price)}
                            </span>
                            {item.originalPrice && (
                              <span className="block text-[10px] text-[#806D61] line-through leading-none">
                                {formatCurrency(item.originalPrice)}
                              </span>
                            )}
                          </div>

                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.88 }}
                            onClick={(e) => handleAdd(e, item)}
                            aria-label={`Add ${item.name} to Food Tray`}
                            className={cn(
                              'h-8 w-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0',
                              isAdded
                                ? 'bg-[#7DA76C] text-white'
                                : 'bg-[#33251F] text-[#FFF7EB] hover:bg-[#F47B35]',
                            )}
                          >
                            {isAdded ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </motion.button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
