import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Plus, ThermometerSnowflake } from 'lucide-react';
import type { GroceryProduct, GrocerySectionId } from '@/data/grocery';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { cn, formatCurrency } from '@/lib/utils';

interface PhysicalFixtureShelfProps {
  sectionId: GrocerySectionId;
  title: string;
  fixtureCode: string;
  products: GroceryProduct[];
}

export function PhysicalFixtureShelf({
  sectionId,
  title,
  fixtureCode,
  products,
}: PhysicalFixtureShelfProps) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const launchFlyToCart = useUIStore((s) => s.launchFlyToCart);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>, item: GroceryProduct) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    launchFlyToCart({
      image: item.image,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      accent: 'green',
    });
    addItem({
      id: item.id,
      productId: item.id,
      name: item.name,
      domain: 'grocery',
      price: item.price,
      image: item.image,
      unit: item.unit,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${item.name}`,
      subtitle: `${item.fixtureSlot} · Bunzo Basket`,
      accent: 'green',
    });
    setAddedId(item.id);
    window.setTimeout(() => setAddedId(null), 1000);
  };

  /* 1. FRESH PRODUCE — Dark Slatted Market Crates + Overhead Strip Light + Metal Price Tag Rail */
  if (sectionId === 'fresh-produce') {
    return (
      <div className="rounded-[26px] bg-[#1C1915] border-[6px] border-[#2C2620] shadow-[0_28px_60px_-16px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Glowing Warm Overhead Market Strip Light */}
        <div className="relative bg-[#14110E] px-6 py-4 flex items-center justify-between border-b border-[#3A322A]">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 bottom-0 h-2 rounded-full bg-gradient-to-r from-transparent via-[#FFF2B2] to-transparent shadow-[0_0_26px_8px_rgba(255,232,145,0.5)]"
          />
          <div className="flex items-center gap-3 relative z-10">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7DA76C]" />
            <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.08em] text-[#FFF7EB]">
              {title}
            </h3>
          </div>
          <span className="text-[11px] font-mono font-bold text-[#FFE891] bg-black/50 px-3 py-1 rounded-full border border-[#FFE891]/25 relative z-10">
            {fixtureCode} · Chilled Mist
          </span>
        </div>

        {/* Crate Cubbies Grid */}
        <div className="p-4 sm:p-6 bg-gradient-to-b from-[#2A241C] via-[#1D1915] to-[#171410]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-6">
            {products.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div key={item.id} className="flex flex-col">
                  {/* Individual Dark Crate Cubby */}
                  <Link
                    to={`/grocery/${item.id}`}
                    className="group relative aspect-[4/3.6] rounded-t-xl rounded-b-sm overflow-hidden bg-[#100D0A] border-x-[6px] border-t-[6px] border-[#302A24] shadow-[inset_0_8px_20px_rgba(0,0,0,0.65)]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    {/* Warm overhead highlight */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#FFF2B2]/25 to-transparent pointer-events-none"
                    />
                    <span className="absolute top-2 left-2 bg-[#14110E]/82 text-[#CDE9BF] text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                      {item.fixtureSlot}
                    </span>
                  </Link>

                  {/* Metal Shelf Rail Lip with Printed White Grocery Price Tag */}
                  <div className="bg-gradient-to-b from-[#534C44] to-[#2F2A25] border-t border-[#766D62] px-2.5 py-2.5 rounded-b-md shadow-md">
                    <div className="bg-[#FAF8F2] text-[#1A1612] rounded-sm px-2.5 py-1.5 flex items-center justify-between gap-2 shadow-inner">
                      <Link to={`/grocery/${item.id}`} className="min-w-0 flex-1">
                        <p className="font-display text-xs font-bold leading-tight truncate hover:text-[#5F884E]">
                          {item.name}
                        </p>
                        <p className="text-[10px] font-mono text-[#685D53] mt-0.5">
                          {item.unit} · <strong className="text-[#1A1612]">{formatCurrency(item.price)}</strong>
                        </p>
                      </Link>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={(e) => handleAdd(e, item)}
                        aria-label={`Add ${item.name}`}
                        className={cn(
                          'h-7 w-7 rounded-sm flex items-center justify-center shrink-0 cursor-pointer transition-colors',
                          isAdded
                            ? 'bg-[#33251F] text-[#FFF7EB]'
                            : 'bg-[#7DA76C] text-white hover:bg-[#5F884E]',
                        )}
                      >
                        {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </motion.button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* 2. MEAT & FROZEN — Compact Glass-Door Display Freezer (-18°C LED + Frosty Sheen + Wire Shelves) */
  if (sectionId === 'meat-frozen') {
    return (
      <div className="rounded-[26px] bg-[#162028] border-[8px] border-[#394854] shadow-[0_28px_60px_-16px_rgba(0,0,0,0.65)] overflow-hidden relative">
        {/* Top Stainless Freezer Canopy with Digital Temp Readout */}
        <div className="relative bg-gradient-to-b from-[#2B3741] to-[#1D262E] px-6 py-4 flex items-center justify-between border-b-2 border-[#4F616F]">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 bottom-0 h-1.5 rounded-full bg-gradient-to-r from-transparent via-[#CFE8FF] to-transparent shadow-[0_0_24px_8px_rgba(173,218,255,0.45)]"
          />
          <div className="flex items-center gap-2.5 relative z-10">
            <ThermometerSnowflake className="w-5 h-5 text-[#9DD1FF]" />
            <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.08em] text-[#F0F7FF]">
              {title}
            </h3>
          </div>
          <span className="font-mono text-xs font-bold text-[#7EF3A7] bg-[#0B1217] border border-[#7EF3A7]/35 px-3 py-1 rounded-md shadow-inner relative z-10">
            -18.0°C · {fixtureCode}
          </span>
        </div>

        {/* Glass-Door Cabinet Interior */}
        <div className="relative p-5 sm:p-7 bg-gradient-to-b from-[#22303B] via-[#1B2630] to-[#121A21]">
          {/* Subtle Vertical Glass-Door Mullion + Diagonal Reflection */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 bg-gradient-to-r from-[#2D3B47] via-[#4D5E6B] to-[#2D3B47] z-20 pointer-events-none shadow-lg"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.08)_0%,transparent_28%,rgba(207,232,255,0.05)_50%,transparent_72%)] z-20 pointer-events-none"
          />

          {/* Twin Freezer Door Handles */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-[calc(50%-24px)] w-2 h-28 rounded-full bg-gradient-to-b from-[#B9C8D4] via-[#EBF4FA] to-[#7D8F9D] z-30 shadow-md pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-[calc(50%+16px)] w-2 h-28 rounded-full bg-gradient-to-b from-[#B9C8D4] via-[#EBF4FA] to-[#7D8F9D] z-30 shadow-md pointer-events-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 lg:gap-x-8 gap-y-7 relative z-10">
            {products.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div key={item.id} className="flex flex-col">
                  <Link
                    to={`/grocery/${item.id}`}
                    className="group relative aspect-[4/3.6] rounded-t-xl overflow-hidden bg-[#0E151B] border-2 border-[#3C5060] shadow-inner"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-[#0E151B]/85 text-[#9DD1FF] text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#9DD1FF]/25">
                      {item.fixtureSlot}
                    </span>
                  </Link>

                  {/* Wire Shelf Bar + Cool White Freezer Tag */}
                  <div className="bg-gradient-to-b from-[#8CA0B0] to-[#4F616F] pt-1.5 pb-2 px-2 rounded-b-md shadow-md">
                    <div className="bg-[#EEF6FF] text-[#142029] rounded-sm px-2.5 py-1.5 flex items-center justify-between gap-2">
                      <Link to={`/grocery/${item.id}`} className="min-w-0 flex-1">
                        <p className="font-display text-xs font-bold truncate leading-tight">
                          {item.name}
                        </p>
                        <p className="text-[10px] font-mono text-[#486073] mt-0.5">
                          {item.unit} · <strong className="text-[#142029]">{formatCurrency(item.price)}</strong>
                        </p>
                      </Link>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={(e) => handleAdd(e, item)}
                        aria-label={`Add ${item.name}`}
                        className={cn(
                          'h-7 w-7 rounded-sm flex items-center justify-center shrink-0 cursor-pointer transition-colors',
                          isAdded
                            ? 'bg-[#142029] text-white'
                            : 'bg-[#2E75B6] text-white hover:bg-[#1E598F]',
                        )}
                      >
                        {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </motion.button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* 3. BAKERY — Warm Honey-Oak Bread Racks + Golden Morning Light */
  if (sectionId === 'bakery') {
    return (
      <div className="rounded-[26px] bg-[#3A2112] border-[8px] border-[#6A3F23] shadow-[0_28px_60px_-16px_rgba(0,0,0,0.55)] overflow-hidden">
        <div className="relative bg-[#2B170C] px-6 py-4 flex items-center justify-between border-b-2 border-[#7E4C2B]">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 bottom-0 h-2 rounded-full bg-gradient-to-r from-transparent via-[#FFDA94] to-transparent shadow-[0_0_26px_8px_rgba(255,204,112,0.45)]"
          />
          <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.08em] text-[#FFF4DC] relative z-10">
            {title} · Warm Racks
          </h3>
          <span className="text-[11px] font-mono font-bold text-[#FFDA94] bg-black/40 px-3 py-1 rounded-full border border-[#FFDA94]/30 relative z-10">
            {fixtureCode} · Fresh Daily
          </span>
        </div>

        <div className="p-5 sm:p-7 bg-[linear-gradient(180deg,#4B2B17_0%,#341D0F_100%)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7">
            {products.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div key={item.id} className="flex flex-col">
                  <Link
                    to={`/grocery/${item.id}`}
                    className="group relative aspect-[4/3.5] rounded-t-2xl overflow-hidden bg-[#241208] border-x-4 border-t-4 border-[#7C4B2B]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-[#2B170C]/85 text-[#FFDA94] text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                      {item.fixtureSlot}
                    </span>
                  </Link>

                  {/* Thick Wooden Bread Shelf + Kraft Bakery Tag */}
                  <div className="bg-gradient-to-b from-[#9F6840] to-[#6E4223] pt-2 pb-2.5 px-2.5 rounded-b-md shadow-[0_8px_14px_rgba(0,0,0,0.4)]">
                    <div className="bg-[#FFF4DC] text-[#33251F] rounded-sm px-2.5 py-1.5 flex items-center justify-between gap-2">
                      <Link to={`/grocery/${item.id}`} className="min-w-0 flex-1">
                        <p className="font-display text-xs font-bold truncate leading-tight">
                          {item.name}
                        </p>
                        <p className="text-[10px] font-mono text-[#7C5A43] mt-0.5">
                          {item.unit} · <strong className="text-[#33251F]">{formatCurrency(item.price)}</strong>
                        </p>
                      </Link>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.88 }}
                        onClick={(e) => handleAdd(e, item)}
                        aria-label={`Add ${item.name}`}
                        className={cn(
                          'h-7 w-7 rounded-sm flex items-center justify-center shrink-0 cursor-pointer transition-colors',
                          isAdded
                            ? 'bg-[#33251F] text-[#FFF4DC]'
                            : 'bg-[#F47B35] text-white hover:bg-[#D95B16]',
                        )}
                      >
                        {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </motion.button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* 4. GROCERY ESSENTIALS — Boutique Wall-Mounted Shelves on Warm Cream Plaster */
  return (
    <div className="rounded-[26px] bg-[#EFE0C7] border-[6px] border-[#FFF7EB] shadow-[0_28px_60px_-16px_rgba(0,0,0,0.35)] overflow-hidden text-[#33251F]">
      <div className="bg-[#33251F] text-[#FFF7EB] px-6 py-4 flex items-center justify-between">
        <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.08em]">
          {title} · Pantry Wall Shelves
        </h3>
        <span className="text-[11px] font-mono font-bold text-[#F47B35] bg-white/10 px-3 py-1 rounded-full">
          {fixtureCode}
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
          {products.map((item) => {
            const isAdded = addedId === item.id;
            return (
              <div key={item.id} className="flex flex-col">
                <Link
                  to={`/grocery/${item.id}`}
                  className="group relative aspect-[4/3.6] rounded-t-xl overflow-hidden bg-white mx-1 shadow-warm-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 bg-[#33251F]/85 text-[#FFF7EB] text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                    {item.fixtureSlot}
                  </span>
                </Link>

                {/* Solid Floating Wood Wall Shelf Plank */}
                <div className="bg-gradient-to-b from-[#9B6B43] to-[#6B4425] h-3 rounded-sm shadow-[0_8px_12px_-4px_rgba(51,37,31,0.45)]" />

                {/* Iron Bracket Minimalist Label */}
                <div className="mx-1 bg-white border-x border-b border-[#DFCBB0] rounded-b-lg px-2.5 py-2 flex items-center justify-between gap-2 shadow-warm-sm">
                  <Link to={`/grocery/${item.id}`} className="min-w-0 flex-1">
                    <p className="font-display text-xs font-bold truncate text-[#33251F]">
                      {item.name}
                    </p>
                    <p className="text-[10px] font-mono text-[#806D61] mt-0.5">
                      {item.unit} · <strong className="text-[#33251F]">{formatCurrency(item.price)}</strong>
                    </p>
                  </Link>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={(e) => handleAdd(e, item)}
                    aria-label={`Add ${item.name}`}
                    className={cn(
                      'h-7 w-7 rounded-sm flex items-center justify-center shrink-0 cursor-pointer transition-colors',
                      isAdded
                        ? 'bg-[#7DA76C] text-white'
                        : 'bg-[#33251F] text-[#FFF7EB] hover:bg-[#F47B35]',
                    )}
                  >
                    {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </motion.button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
