import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Flame,
  RotateCcw,
  ShoppingBag,
  Plus,
} from 'lucide-react';
import {
  BUILDER_BUNS,
  BUILDER_PATTIES,
  BUILDER_CHEESES,
  BUILDER_VEGGIES,
  BUILDER_SAUCES,
  BUILDER_EXTRAS,
  type BuilderOption,
} from '@/data/restaurant';
import { HERO_MEDIA } from '@/data/catalog';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatCurrency, cn } from '@/lib/utils';

type StepId = 'bun' | 'patty' | 'cheese' | 'veggies' | 'sauces' | 'extras';

const STEPS: { id: StepId; label: string }[] = [
  { id: 'bun', label: '1. Bun' },
  { id: 'patty', label: '2. Patty' },
  { id: 'cheese', label: '3. Cheese' },
  { id: 'veggies', label: '4. Veggies' },
  { id: 'sauces', label: '5. Sauces' },
  { id: 'extras', label: '6. Extras' },
];

export function BurgerBuilderPage() {
  const [activeStep, setActiveStep] = useState<StepId>('bun');
  const [isExploded, setIsExploded] = useState(true);
  const [burgerName, setBurgerName] = useState('My Bunzo Creation');

  const [bunId, setBunId] = useState(BUILDER_BUNS[0].id);
  const [pattyId, setPattyId] = useState(BUILDER_PATTIES[1].id);
  const [cheeseId, setCheeseId] = useState(BUILDER_CHEESES[0].id);
  const [veggieIds, setVeggieIds] = useState<string[]>(['lettuce', 'tomato', 'pickles']);
  const [sauceIds, setSauceIds] = useState<string[]>(['ember-sauce']);
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);

  const bun = BUILDER_BUNS.find((b) => b.id === bunId) ?? BUILDER_BUNS[0];
  const patty = BUILDER_PATTIES.find((p) => p.id === pattyId) ?? BUILDER_PATTIES[0];
  const cheese = BUILDER_CHEESES.find((c) => c.id === cheeseId) ?? BUILDER_CHEESES[0];
  const veggies = BUILDER_VEGGIES.filter((v) => veggieIds.includes(v.id));
  const sauces = BUILDER_SAUCES.filter((s) => sauceIds.includes(s.id));
  const extras = BUILDER_EXTRAS.filter((e) => extraIds.includes(e.id));

  const { totalPrice, totalCalories } = useMemo(() => {
    const all = [bun, patty, cheese, ...veggies, ...sauces, ...extras];
    return {
      totalPrice: all.reduce((sum, item) => sum + item.price, 0),
      totalCalories: all.reduce((sum, item) => sum + item.calories, 0),
    };
  }, [bun, patty, cheese, veggies, sauces, extras]);

  const toggleMulti = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    id: string,
  ) => {
    setList(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  const resetBuilder = () => {
    setBunId(BUILDER_BUNS[0].id);
    setPattyId(BUILDER_PATTIES[1].id);
    setCheeseId(BUILDER_CHEESES[0].id);
    setVeggieIds(['lettuce', 'tomato', 'pickles']);
    setSauceIds(['ember-sauce']);
    setExtraIds([]);
    setBurgerName('My Bunzo Creation');
  };

  const handleAddCustomBurger = () => {
    const summary = [
      bun.name,
      patty.name,
      cheese.id !== 'no-cheese' ? cheese.name : '',
      ...veggies.map((v) => v.name),
      ...sauces.map((s) => s.name),
      ...extras.map((e) => e.name),
    ].filter(Boolean);

    addItem({
      id: `builder-${bunId}-${pattyId}-${cheeseId}-${veggieIds.sort().join(',')}-${sauceIds.sort().join(',')}-${extraIds.sort().join(',')}`,
      productId: 'custom-burger-builder',
      name: burgerName.trim() || 'Custom Bunzo Burger',
      domain: 'restaurant',
      price: totalPrice,
      image: HERO_MEDIA.heroBurger,
      customization: summary,
    });
    triggerCartPulse();
    pushToast({
      title: `${burgerName.trim() || 'Custom Burger'} Added!`,
      subtitle: `${summary.length} hand-picked layers`,
      accent: 'orange',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const renderOptionGrid = (
    options: BuilderOption[],
    selected: string | string[],
    onSelect: (id: string) => void,
    isMulti = false,
  ) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((option) => {
        const isActive = isMulti
          ? (selected as string[]).includes(option.id)
          : selected === option.id;
        return (
          <motion.button
            key={option.id}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(option.id)}
            className={cn(
              'flex items-center justify-between gap-3 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer',
              isActive
                ? 'bg-[#33251F] border-[#33251F] text-[#FFF7EB] shadow-warm-sm'
                : 'bg-white border-[#E8D8BF] text-[#33251F] hover:border-[#F47B35]',
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-8 h-8 rounded-full shrink-0 border-2 border-black/10 shadow-inner"
                style={{
                  backgroundColor: option.color === 'transparent' ? '#F8EBD7' : option.color,
                }}
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold truncate">{option.name}</p>
                <p className={cn('text-xs truncate', isActive ? 'text-[#E6D6C3]' : 'text-[#806D61]')}>
                  {option.note} · {option.calories} kcal
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={cn('text-xs font-bold', isActive ? 'text-[#F47B35]' : 'text-[#33251F]')}>
                {option.price === 0 ? 'Free' : `+${formatCurrency(option.price)}`}
              </span>
              <span
                className={cn(
                  'h-6 w-6 rounded-full flex items-center justify-center',
                  isActive ? 'bg-[#F47B35] text-white' : 'bg-[#F8EBD7] text-[#806D61]',
                )}
              >
                {isActive ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <Link
            to="/restaurant"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFF7EB] hover:text-[#33251F] bg-[#33251F]/16 hover:bg-[#FFF7EB] px-4 py-2 rounded-full transition-colors w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </Link>

          <button
            type="button"
            onClick={resetBuilder}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#33251F] bg-[#FFF7EB] px-4 py-2 rounded-full hover:bg-[#F8EBD7] cursor-pointer w-fit"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Stack
          </button>
        </div>

        <SectionHeading
          eyebrow="Bunzo Burger Studio"
          eyebrowVariant="white"
          tone="onOrange"
          title="Build Your Dream Burger."
          description="Layer your favorite bun, patty, melted cheese, garden veggies, house sauces and extras with live visual assembly."
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Live Visual Burger Stage */}
          <div className="lg:col-span-5 bg-[#33251F] rounded-[34px] p-6 sm:p-8 text-[#FFF7EB] shadow-warm-lg border border-white/10 lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-3 mb-5">
              <Badge variant="orange" className="bg-[#F47B35]/20 text-[#FFD0AE] border-[#F47B35]/35">
                Live Preview
              </Badge>
              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full">
                <button
                  type="button"
                  onClick={() => setIsExploded(true)}
                  className={cn(
                    'px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors',
                    isExploded ? 'bg-[#FFF7EB] text-[#33251F]' : 'text-[#E6D6C3]',
                  )}
                >
                  Exploded
                </button>
                <button
                  type="button"
                  onClick={() => setIsExploded(false)}
                  className={cn(
                    'px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors',
                    !isExploded ? 'bg-[#FFF7EB] text-[#33251F]' : 'text-[#E6D6C3]',
                  )}
                >
                  Stacked
                </button>
              </div>
            </div>

            {/* Animated Burger Stack */}
            <div
              className={cn(
                'min-h-[340px] rounded-[26px] bg-white/[0.06] border border-white/10 p-6 flex flex-col items-center justify-center transition-all duration-300',
                isExploded ? 'gap-2' : 'gap-0.5',
              )}
            >
              {/* Top Crown Bun */}
              <motion.div
                layout
                className="w-[84%] max-w-[260px] h-14 rounded-t-[80px] rounded-b-[14px] shadow-warm-md relative overflow-hidden border-b-4 border-black/15"
                style={{ backgroundColor: bun.color }}
              >
                <div className="flex justify-around px-8 pt-3 opacity-80">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-2 h-1.5 rounded-full bg-[#FFF7EB]"
                      style={{ transform: `translateY(${i % 2 === 0 ? 0 : 6}px)` }}
                    />
                  ))}
                </div>
              </motion.div>

              <AnimatePresence initial={false}>
                {/* Sauces */}
                {sauces.map((sauce) => (
                  <motion.div
                    key={`sauce-${sauce.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7, height: 0 }}
                    className="w-[74%] max-w-[230px] h-3.5 rounded-full shadow-sm"
                    style={{ backgroundColor: sauce.color }}
                    title={sauce.name}
                  />
                ))}

                {/* Veggies */}
                {veggies.map((veg) => (
                  <motion.div
                    key={`veg-${veg.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.75, height: 0 }}
                    className="w-[88%] max-w-[272px] h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: veg.color }}
                    title={veg.name}
                  />
                ))}

                {/* Extras */}
                {extras.map((extra) => (
                  <motion.div
                    key={`extra-${extra.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.75, height: 0 }}
                    className="w-[80%] max-w-[248px] h-4 rounded-full shadow-sm border border-white/20"
                    style={{ backgroundColor: extra.color }}
                    title={extra.name}
                  />
                ))}

                {/* Cheese */}
                {cheese.id !== 'no-cheese' && (
                  <motion.div
                    key={`cheese-${cheese.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8, height: 0 }}
                    className="w-[86%] max-w-[266px] h-4 rounded-md shadow-sm"
                    style={{ backgroundColor: cheese.color }}
                    title={cheese.name}
                  />
                )}

                {/* Patty */}
                <motion.div
                  key={`patty-${patty.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={cn(
                    'w-[86%] max-w-[268px] rounded-[16px] shadow-warm-md border-t border-white/15',
                    patty.id === 'double-smash' ? 'h-11' : 'h-7',
                  )}
                  style={{ backgroundColor: patty.color }}
                  title={patty.name}
                />
              </AnimatePresence>

              {/* Bottom Bun */}
              <motion.div
                layout
                className="w-[84%] max-w-[260px] h-9 rounded-t-[10px] rounded-b-[24px] shadow-warm-md border-t-2 border-white/20"
                style={{ backgroundColor: bun.color }}
              />
            </div>

            {/* Name + Totals */}
            <div className="mt-6 space-y-4">
              <input
                type="text"
                value={burgerName}
                onChange={(e) => setBurgerName(e.target.value)}
                placeholder="Name your burger..."
                aria-label="Name your custom burger"
                className="w-full h-11 rounded-full bg-white/10 border border-white/15 px-4 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#F47B35]"
              />

              <div className="flex items-center justify-between pt-2 border-t border-white/12">
                <div>
                  <p className="text-xs text-[#E6D6C3]">Total Price</p>
                  <p className="font-display text-3xl font-bold text-white">
                    {formatCurrency(totalPrice)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#F47B35]">
                    <Flame className="w-3.5 h-3.5" />
                    {totalCalories} kcal
                  </p>
                  <p className="text-xs text-[#E6D6C3] mt-0.5">
                    {veggies.length + sauces.length + extras.length + (cheese.id !== 'no-cheese' ? 3 : 2)}{' '}
                    layers
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                fullWidth
                variant={added ? 'green' : 'primary'}
                onClick={handleAddCustomBurger}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Bag!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 text-[#F47B35]" />
                    Add Custom Burger · {formatCurrency(totalPrice)}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right: Step Tabs & Ingredient Pickers */}
          <div className="lg:col-span-7 bg-[#FFF7EB] rounded-[34px] p-6 sm:p-8 shadow-warm-lg border-2 border-white space-y-6">
            {/* Step Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {STEPS.map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={cn(
                      'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0',
                      isActive
                        ? 'bg-[#F47B35] text-white shadow-warm-sm'
                        : 'bg-[#F8EBD7] text-[#33251F] hover:bg-[#EFE0C7]',
                    )}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>

            {/* Active Step Picker */}
            <div className="space-y-4">
              {activeStep === 'bun' && (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#33251F]">Pick Your Bun</h2>
                  {renderOptionGrid(BUILDER_BUNS, bunId, setBunId)}
                </>
              )}
              {activeStep === 'patty' && (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#33251F]">Choose Your Patty</h2>
                  {renderOptionGrid(BUILDER_PATTIES, pattyId, setPattyId)}
                </>
              )}
              {activeStep === 'cheese' && (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#33251F]">Select Melted Cheese</h2>
                  {renderOptionGrid(BUILDER_CHEESES, cheeseId, setCheeseId)}
                </>
              )}
              {activeStep === 'veggies' && (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#33251F]">
                    Greens &amp; Fresh Veggies
                  </h2>
                  {renderOptionGrid(
                    BUILDER_VEGGIES,
                    veggieIds,
                    (id) => toggleMulti(veggieIds, setVeggieIds, id),
                    true,
                  )}
                </>
              )}
              {activeStep === 'sauces' && (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#33251F]">
                    Drizzle House Sauces
                  </h2>
                  {renderOptionGrid(
                    BUILDER_SAUCES,
                    sauceIds,
                    (id) => toggleMulti(sauceIds, setSauceIds, id),
                    true,
                  )}
                </>
              )}
              {activeStep === 'extras' && (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#33251F]">
                    Extra Indulgent Toppings
                  </h2>
                  {renderOptionGrid(
                    BUILDER_EXTRAS,
                    extraIds,
                    (id) => toggleMulti(extraIds, setExtraIds, id),
                    true,
                  )}
                </>
              )}
            </div>

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-5 border-t border-[#E8D8BF]">
              <Button
                variant="secondary"
                size="md"
                disabled={activeStep === STEPS[0].id}
                onClick={() => {
                  const idx = STEPS.findIndex((s) => s.id === activeStep);
                  if (idx > 0) setActiveStep(STEPS[idx - 1].id);
                }}
              >
                Previous Step
              </Button>
              {activeStep !== STEPS[STEPS.length - 1].id ? (
                <Button
                  variant="dark"
                  size="md"
                  onClick={() => {
                    const idx = STEPS.findIndex((s) => s.id === activeStep);
                    if (idx < STEPS.length - 1) setActiveStep(STEPS[idx + 1].id);
                  }}
                >
                  Next Step
                </Button>
              ) : (
                <Button variant="green" size="md" onClick={handleAddCustomBurger}>
                  Finish &amp; Add to Bag
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
