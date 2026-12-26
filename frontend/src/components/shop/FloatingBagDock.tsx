import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { HERO_MEDIA } from '@/data/catalog';
import { formatCurrency } from '@/lib/utils';

export function FloatingBagDock() {
  const totalItems = useCartStore((s) => s.getTotalItems());
  const subtotal = useCartStore((s) => s.getSubtotal());
  const openCart = useUIStore((s) => s.openCart);
  const isCartOpen = useUIStore((s) => s.isCartOpen);
  const cartPulse = useUIStore((s) => s.cartPulse);

  if (isCartOpen) return null;

  return (
    <div className="fixed bottom-20 md:bottom-5 right-4 md:right-6 z-40">
      <motion.button
        id="bunzo-floating-basket"
        key={cartPulse}
        type="button"
        onClick={openCart}
        aria-label={`Open Bunzo basket (${totalItems} items)`}
        initial={cartPulse > 0 ? { scale: 1, rotate: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
        animate={
          cartPulse > 0
            ? { scale: [1, 1.18, 0.94, 1.04, 1], rotate: [0, -7, 6, -3, 0] }
            : { opacity: 1, y: 0, scale: 1 }
        }
        whileHover={{ scale: 1.08, y: -4 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: cartPulse > 0 ? 0.55 : 0.4 }}
        className="relative group flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B35] rounded-3xl"
      >
        {/* Count Badge */}
        <span
          className={`absolute -top-1 -right-1 z-20 min-w-[28px] h-7 px-2 rounded-full text-xs font-display font-bold flex items-center justify-center shadow-warm-md border-2 border-[#FFF7EB] transition-colors ${
            totalItems > 0 ? 'bg-[#D94C36] text-white' : 'bg-[#33251F] text-[#FFF7EB]'
          }`}
        >
          {totalItems}
        </span>

        {/* Open Woven Bunzo Picnic Basket PNG */}
        <img
          src={HERO_MEDIA.basketCutout}
          alt="Bunzo shopping basket"
          className="w-24 sm:w-28 md:w-32 h-auto object-contain select-none drop-shadow-[0_18px_24px_rgba(26,17,14,0.42)] transition-transform duration-300"
        />

        {/* Compact Total Pill Beneath Basket */}
        {totalItems > 0 && (
          <span className="-mt-2 z-20 bg-[#1A110E] text-[#FFF7EB] border border-white/20 px-3 py-1 rounded-full text-[11px] font-display font-bold shadow-warm-md">
            {formatCurrency(subtotal)}
          </span>
        )}
      </motion.button>
    </div>
  );
}
