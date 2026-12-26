import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, Check, Flame, Plus, Star } from 'lucide-react';
import { useRestaurantItemsQuery } from '@/hooks/useBunzoData';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ApiOfflineCard } from '@/components/ui/ApiStateBanner';
import { formatCurrency } from '@/lib/utils';

interface SlotRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface MeasuredSlots {
  heroBurger: SlotRect;
  catBurger: SlotRect;
  catFries: SlotRect;
  catDrink: SlotRect;
  comboBurger: SlotRect;
  comboFries: SlotRect;
  comboDrink: SlotRect;
  /** Scroll progress [0..1] when each act center aligns nicely with viewport center */
  pHero: number;
  pCat: number;
  pCombo: number;
}

function measureRelative(el: HTMLElement, root: HTMLElement): SlotRect {
  const r = el.getBoundingClientRect();
  const base = root.getBoundingClientRect();
  return {
    x: r.left - base.left,
    y: r.top - base.top,
    w: r.width,
    h: r.height,
  };
}

/** Single travelling element interpolated between EXACT measured DOM slot coordinates */
function TravellingItem({
  src,
  alt,
  progress,
  stops,
  rects,
  rotations,
  className,
}: {
  src: string;
  alt: string;
  progress: MotionValue<number>;
  stops: [number, number, number];
  rects: [SlotRect, SlotRect, SlotRect];
  rotations: [number, number, number];
  className?: string;
}) {
  const x = useTransform(progress, stops, [rects[0].x, rects[1].x, rects[2].x]);
  const y = useTransform(progress, stops, [rects[0].y, rects[1].y, rects[2].y]);
  const width = useTransform(progress, stops, [rects[0].w, rects[1].w, rects[2].w]);
  const height = useTransform(progress, stops, [rects[0].h, rects[1].h, rects[2].h]);
  const rotate = useTransform(progress, stops, rotations);

  return (
    <motion.img
      src={src}
      alt={alt}
      style={{
        left: x,
        top: y,
        width,
        height,
        rotate,
      }}
      className={className}
    />
  );
}

export function StoryScrollFlow() {
  const flowRef = useRef<HTMLDivElement>(null);
  const heroBurgerRef = useRef<HTMLDivElement>(null);
  const catBurgerRef = useRef<HTMLDivElement>(null);
  const catFriesRef = useRef<HTMLDivElement>(null);
  const catDrinkRef = useRef<HTMLDivElement>(null);
  const comboBurgerRef = useRef<HTMLDivElement>(null);
  const comboFriesRef = useRef<HTMLDivElement>(null);
  const comboDrinkRef = useRef<HTMLDivElement>(null);
  const actCatRef = useRef<HTMLElement>(null);
  const actComboRef = useRef<HTMLElement>(null);

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );
  const [slots, setSlots] = useState<MeasuredSlots | null>(null);
  const [comboAdded, setComboAdded] = useState(false);

  const { data: items, isLoading, isError, refetch } = useRestaurantItemsQuery();
  const addItem = useCartStore((s) => s.addItem);
  const launchFlyToCart = useUIStore((s) => s.launchFlyToCart);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const pushToast = useUIStore((s) => s.pushToast);

  const comboItem = items?.find((i) => i.id === 'bunzo-classic-feast-combo') ?? items?.[0];

  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ['start start', 'end end'],
  });

  const measureAll = useCallback(() => {
    const root = flowRef.current;
    if (
      !root ||
      !heroBurgerRef.current ||
      !catBurgerRef.current ||
      !catFriesRef.current ||
      !catDrinkRef.current ||
      !comboBurgerRef.current ||
      !comboFriesRef.current ||
      !comboDrinkRef.current ||
      !actCatRef.current ||
      !actComboRef.current
    ) {
      return;
    }

    const totalScrollable = Math.max(1, root.offsetHeight - window.innerHeight);
    const rootRect = root.getBoundingClientRect();
    const catRect = actCatRef.current.getBoundingClientRect();
    const comboRect = actComboRef.current.getBoundingClientRect();

    // Exact scroll progress when each section center aligns cleanly with viewport center
    const catCenterOffset = catRect.top - rootRect.top + catRect.height / 2 - window.innerHeight / 2;
    const comboCenterOffset =
      comboRect.top - rootRect.top + comboRect.height / 2 - window.innerHeight / 2;

    const pHero = 0;
    const pCat = Math.min(0.65, Math.max(0.2, catCenterOffset / totalScrollable));
    const pCombo = Math.min(1, Math.max(pCat + 0.2, comboCenterOffset / totalScrollable));

    setSlots({
      heroBurger: measureRelative(heroBurgerRef.current, root),
      catBurger: measureRelative(catBurgerRef.current, root),
      catFries: measureRelative(catFriesRef.current, root),
      catDrink: measureRelative(catDrinkRef.current, root),
      comboBurger: measureRelative(comboBurgerRef.current, root),
      comboFries: measureRelative(comboFriesRef.current, root),
      comboDrink: measureRelative(comboDrinkRef.current, root),
      pHero,
      pCat,
      pCombo,
    });
  }, []);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useLayoutEffect(() => {
    if (!isDesktop) return;
    measureAll();
    const ro = new ResizeObserver(() => measureAll());
    if (flowRef.current) ro.observe(flowRef.current);
    window.addEventListener('resize', measureAll, { passive: true });
    const t = window.setTimeout(measureAll, 150);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measureAll);
      window.clearTimeout(t);
    };
  }, [isDesktop, measureAll, items]);

  const handleAddCombo = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!comboItem) return;
    const rect = e.currentTarget.getBoundingClientRect();
    launchFlyToCart({
      image: comboItem.image,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      accent: 'orange',
    });
    addItem({
      id: comboItem.id,
      productId: comboItem.id,
      name: comboItem.name,
      domain: 'restaurant',
      price: comboItem.price,
      image: comboItem.image,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${comboItem.name}!`,
      subtitle: 'Complete combo placed on your Food Tray',
      accent: 'orange',
    });
    setComboAdded(true);
    window.setTimeout(() => setComboAdded(false), 1200);
  };

  return (
    <div ref={flowRef} className="relative overflow-x-clip">
      {/* SINGLE EXACT ANCHOR-MEASURED TRAVELLING LAYER (Tablet & Desktop >= 768px) */}
      {isDesktop && slots && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 pointer-events-none overflow-visible"
        >
          {/* ONE Burger: Hero -> Categories Burgers Slot -> Combo Center Slot */}
          <TravellingItem
            src={HERO_MEDIA.heroBurgerCutout}
            alt="Bunzo signature smash burger"
            progress={scrollYProgress}
            stops={[slots.pHero, slots.pCat, slots.pCombo]}
            rects={[slots.heroBurger, slots.catBurger, slots.comboBurger]}
            rotations={[0, -5, 0]}
            className="absolute object-contain select-none drop-shadow-[0_28px_34px_rgba(51,37,31,0.34)] will-change-[left,top,width,height,transform]"
          />

          {/* ONE Fries: Stays in Categories Fries Slot until pCat -> glides to Combo Left Slot */}
          <TravellingItem
            src={HERO_MEDIA.floatingFriesCutout}
            alt="Crispy golden french fries"
            progress={scrollYProgress}
            stops={[slots.pHero, slots.pCat, slots.pCombo]}
            rects={[slots.catFries, slots.catFries, slots.comboFries]}
            rotations={[0, 0, -10]}
            className="absolute object-contain select-none drop-shadow-[0_20px_24px_rgba(51,37,31,0.28)] will-change-[left,top,width,height,transform]"
          />

          {/* ONE Drink Shake Cutout: Stays in Categories Drink Slot until pCat -> glides to Combo Right Slot */}
          <TravellingItem
            src={HERO_MEDIA.floatingShakeCutout}
            alt="Chocolate Oreo shake"
            progress={scrollYProgress}
            stops={[slots.pHero, slots.pCat, slots.pCombo]}
            rects={[slots.catDrink, slots.catDrink, slots.comboDrink]}
            rotations={[0, 0, 8]}
            className="absolute object-contain select-none drop-shadow-[0_22px_26px_rgba(51,37,31,0.34)] will-change-[left,top,width,height,transform]"
          />
        </div>
      )}

      {/* ACT 1 — HERO (Rich Multi-Tone Studio Gradient: Light Amber Spotlight → Deep Burnt Ember) */}
      <section className="relative min-h-[84vh] w-full text-[#FFF7EB] pt-28 pb-16 flex items-center overflow-hidden bg-[radial-gradient(ellipse_70%_75%_at_72%_48%,#FFA84C_0%,#F47B35_44%,#C94B1A_82%,#6D2410_100%)]">
        {/* Subtle Warm Editorial Depth Layers */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(26,17,14,0.42)_0%,transparent_48%,rgba(255,220,168,0.22)_100%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[10%] w-[560px] h-[560px] rounded-full bg-[#FFE1B3]/25 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-20 w-[460px] h-[460px] rounded-full bg-[#33140A]/40 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cream-dots opacity-45 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="md:col-span-6 space-y-6 z-10">
              <h1 className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[clamp(2.9rem,6vw,5.4rem)]">
                <span className="block text-[#FFF7EB]">Not Just A</span>
                <span className="block text-[#33251F]">Burger.</span>
                <span className="block text-[#FFF7EB]">It&apos;s Bunzo.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#FFF7EB]/92 leading-relaxed max-w-md">
                Crafted with passion, served hot from our kitchen or fresh off our neighbourhood
                grocery shelves — all inside one unified bag.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to="/restaurant">
                  <Button size="lg" variant="primary" className="h-13 px-7">
                    Explore Menu
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/grocery">
                  <Button size="lg" variant="dark" className="h-13 px-7">
                    Visit Grocery Shop
                  </Button>
                </Link>
              </div>
            </div>

            {/* Measured Hero Burger Anchor Slot */}
            <div className="md:col-span-6 flex items-center justify-center">
              <div
                ref={heroBurgerRef}
                className="w-full max-w-[340px] md:max-w-[420px] lg:max-w-[500px] aspect-square flex items-center justify-center"
              >
                {/* Mobile-only static burger */}
                {!isDesktop && (
                  <img
                    src={HERO_MEDIA.heroBurgerCutout}
                    alt="Signature Bunzo double smash cheeseburger"
                    className="w-full h-full object-contain drop-shadow-[0_28px_32px_rgba(51,37,31,0.34)]"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2 — CATEGORIES (#FFF7EB Warm Editorial Cream) */}
      <section
        ref={actCatRef}
        id="categories-act"
        className="relative py-20 lg:py-24 bg-[#FFF7EB] text-[#33251F]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F47B35]">
                  Menu Categories
                </span>
                <span className="h-px w-10 bg-[#33251F]/25" />
              </div>
              <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
                Pick Your <span className="text-[#F47B35]">Craving.</span>
              </h2>
            </div>

            <Link to="/restaurant">
              <Button variant="dark" size="md">
                View All 9 Categories
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Burgers Category Card */}
            <Link
              to="/restaurant"
              className="group bg-white rounded-[32px] p-7 border border-[#EFE2CE] shadow-warm-sm hover:shadow-warm-md transition-shadow flex flex-col items-center text-center"
            >
              <div
                ref={catBurgerRef}
                className="w-44 h-44 lg:w-52 lg:h-52 rounded-full bg-[#F8EBD7]/65 flex items-center justify-center mb-5"
              >
                {!isDesktop && (
                  <img
                    src={HERO_MEDIA.heroBurgerCutout}
                    alt="Burgers"
                    className="w-40 h-40 object-contain drop-shadow-[0_18px_20px_rgba(51,37,31,0.2)]"
                  />
                )}
              </div>
              <Badge variant="orange" className="mb-2">01 · Flame Seared</Badge>
              <h3 className="font-display text-2xl font-bold text-[#33251F] group-hover:text-[#F47B35] transition-colors">
                Burgers
              </h3>
              <p className="text-xs text-[#806D61] mt-1">
                Crispy-edged double smash &amp; hot honey chicken
              </p>
            </Link>

            {/* Fries Category Card */}
            <Link
              to="/restaurant"
              className="group bg-white rounded-[32px] p-7 border border-[#EFE2CE] shadow-warm-sm hover:shadow-warm-md transition-shadow flex flex-col items-center text-center"
            >
              <div
                ref={catFriesRef}
                className="w-44 h-44 lg:w-52 lg:h-52 rounded-full bg-[#F8EBD7]/65 flex items-center justify-center mb-5"
              >
                {!isDesktop && (
                  <img
                    src={HERO_MEDIA.floatingFriesCutout}
                    alt="French Fries"
                    className="w-40 h-40 object-contain drop-shadow-[0_18px_20px_rgba(51,37,31,0.2)]"
                  />
                )}
              </div>
              <Badge variant="orange" className="mb-2">02 · Double Fried</Badge>
              <h3 className="font-display text-2xl font-bold text-[#33251F] group-hover:text-[#F47B35] transition-colors">
                French Fries
              </h3>
              <p className="text-xs text-[#806D61] mt-1">
                Smoked paprika salt &amp; warm cheddar dip
              </p>
            </Link>

            {/* Drinks Category Card */}
            <Link
              to="/restaurant"
              className="group bg-white rounded-[32px] p-7 border border-[#EFE2CE] shadow-warm-sm hover:shadow-warm-md transition-shadow flex flex-col items-center text-center"
            >
              <div
                ref={catDrinkRef}
                className="w-44 h-44 lg:w-52 lg:h-52 rounded-full bg-[#7DA76C]/15 flex items-center justify-center mb-5"
              >
                {!isDesktop && (
                  <img
                    src={HERO_MEDIA.floatingShakeCutout}
                    alt="Drinks & Shakes"
                    className="w-40 h-40 object-contain drop-shadow-[0_18px_20px_rgba(51,37,31,0.22)]"
                  />
                )}
              </div>
              <Badge variant="green" className="mb-2">03 · Ice Cold</Badge>
              <h3 className="font-display text-2xl font-bold text-[#33251F] group-hover:text-[#F47B35] transition-colors">
                Drinks &amp; Shakes
              </h3>
              <p className="text-xs text-[#806D61] mt-1">
                Blood orange coolers &amp; toasted brioche shakes
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* ACT 3 — CONVERGED COMBO FEAST (#1A110E Deep Espresso) */}
      <section
        ref={actComboRef}
        className="relative py-20 lg:py-28 bg-[#1A110E] text-[#FFF7EB]"
      >
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F47B35]/18 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Exact Measured Combo Landing Stage */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[480px] h-[280px] sm:h-[320px] rounded-[36px] bg-white/[0.04] border border-white/10 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute bottom-8 w-[80%] h-14 rounded-full bg-[#F47B35]/28 blur-2xl"
                />

                {/* Left: Fries Combo Landing Slot */}
                <div
                  ref={comboFriesRef}
                  className="w-28 h-28 sm:w-36 sm:h-36 -mr-8 -translate-y-5 shrink-0 flex items-center justify-center"
                >
                  {!isDesktop && (
                    <img
                      src={HERO_MEDIA.floatingFriesCutout}
                      alt="Crispy fries"
                      className="w-full h-full object-contain -rotate-12 drop-shadow-[0_18px_20px_rgba(0,0,0,0.45)]"
                    />
                  )}
                </div>

                {/* Center: Burger Combo Landing Slot */}
                <div
                  ref={comboBurgerRef}
                  className="w-40 h-40 sm:w-52 sm:h-52 shrink-0 z-10 flex items-center justify-center"
                >
                  {!isDesktop && (
                    <img
                      src={HERO_MEDIA.heroBurgerCutout}
                      alt="Signature smash burger"
                      className="w-full h-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]"
                    />
                  )}
                </div>

                {/* Right: Drink Combo Landing Slot (Tall & Balanced Beside Burger) */}
                <div
                  ref={comboDrinkRef}
                  className="w-36 h-44 sm:w-44 sm:h-52 -ml-10 -translate-y-2 shrink-0 flex items-center justify-center"
                >
                  {!isDesktop && (
                    <img
                      src={HERO_MEDIA.floatingShakeCutout}
                      alt="Chocolate Oreo shake"
                      className="w-full h-full object-contain drop-shadow-[0_22px_26px_rgba(0,0,0,0.5)] rotate-6"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Live Combo Card (Strictly from PostgreSQL) */}
            <div className="lg:col-span-6 space-y-6">
              {isLoading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-5 w-36 rounded-full bg-white/10" />
                  <div className="h-12 w-3/4 rounded-2xl bg-white/10" />
                  <div className="h-20 w-full rounded-2xl bg-white/10" />
                </div>
              ) : isError || !comboItem ? (
                <ApiOfflineCard
                  title="Combo details are offline"
                  message="Start the Bunzo NestJS backend to load the live Signature Combo from PostgreSQL."
                  onRetry={() => refetch()}
                />
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="orange" className="bg-[#F47B35]/20 text-[#FFD0AE] border-[#F47B35]/40">
                      <Flame className="w-3.5 h-3.5" />
                      All 3 Together · Best Value
                    </Badge>
                    {comboItem.offerLabel && <Badge variant="red">{comboItem.offerLabel}</Badge>}
                  </div>

                  <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
                    {comboItem.name}
                  </h2>

                  <p className="text-base sm:text-lg text-[#E6D6C3] leading-relaxed max-w-lg">
                    {comboItem.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {comboItem.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#FFF7EB]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-5 pt-2">
                    <div>
                      <span className="font-display text-4xl font-bold text-[#F47B35]">
                        {formatCurrency(comboItem.price)}
                      </span>
                      {comboItem.originalPrice && (
                        <span className="ml-2.5 text-base text-[#E6D6C3]/60 line-through">
                          {formatCurrency(comboItem.originalPrice)}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#FFF7EB]">
                      <Star className="w-4 h-4 fill-[#F5B52E] text-[#F5B52E]" />
                      {comboItem.rating.toFixed(1)} ({comboItem.reviewCount})
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <Button
                      size="lg"
                      variant={comboAdded ? 'green' : 'primary'}
                      onClick={handleAddCombo}
                      className="h-14 px-8"
                    >
                      {comboAdded ? (
                        <>
                          <Check className="w-5 h-5" />
                          Added Combo!
                        </>
                      ) : (
                        <>
                          <Plus className="w-5 h-5 text-[#F47B35]" />
                          Add Combo to Bag
                        </>
                      )}
                    </Button>
                    <Link to={`/restaurant/${comboItem.id}`}>
                      <Button size="lg" variant="outline" className="h-14 px-7">
                        Customize Combo
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
