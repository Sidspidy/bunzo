import { useRef } from 'react';
import { motion } from 'framer-motion';

const MARQUEE_ITEMS = [
  'DOUBLE SMASH BURGERS',
  'WOOD-FIRED SOURDOUGH PIZZA',
  'CRISPY EMBER FRIES',
  'FRESH PRODUCE BASKETS',
  'WARM MORNING BAKERY',
  'GLASS-DOOR FREEZER PICKS',
  'ONE SHARED BUNZO BAG',
  'EAT. EXPLORE. CREATE.',
];

export function FoodMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div
      aria-hidden="true"
      className="relative bg-[#33251F] text-[#FFF7EB] py-4 sm:py-5 overflow-hidden border-y border-white/10 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max group"
      >
        {[0, 1].map((loopIndex) => (
          <motion.div
            key={loopIndex}
            className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              repeat: Infinity,
              repeatType: 'loop',
              duration: 28,
              ease: 'linear',
            }}
          >
            {MARQUEE_ITEMS.map((text, idx) => (
              <div key={`${loopIndex}-${idx}`} className="flex items-center gap-8 sm:gap-12">
                <span className="font-display text-sm sm:text-base font-bold tracking-[0.14em] whitespace-nowrap">
                  {text}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#F47B35] shrink-0" />
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
