import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore, type CartItem } from '@/store/cartStore';
import { calculateTotals, useOrderStore } from '@/store/orderStore';
import { useUIStore } from '@/store/uiStore';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { FoodTrayIcon, GroceryBasketIcon } from '@/components/shop/TrayAndBasketIcons';
import { HERO_MEDIA } from '@/data/catalog';

function CartItemRow({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 24 }}
      className="flex gap-3.5 bg-white rounded-2xl p-3 border border-[#EFE2CE] shadow-warm-sm"
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-18 h-18 rounded-xl object-cover shrink-0 bg-[#F8EBD7]"
      />
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-display text-sm font-bold text-[#33251F] leading-snug truncate">
              {item.name}
            </h4>
            {item.unit && <p className="text-xs text-[#806D61]">{item.unit}</p>}
            {item.customization && item.customization.length > 0 && (
              <p className="text-[11px] text-[#806D61] line-clamp-1 mt-0.5">
                {item.customization.join(' · ')}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.name}`}
            className="text-[#806D61] hover:text-[#D94C36] transition-colors cursor-pointer p-1"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 mt-2">
          <div className="inline-flex items-center rounded-full bg-[#F8EBD7] p-0.5 border border-[#E7D5B9]">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="h-7 w-7 rounded-full flex items-center justify-center text-[#33251F] hover:bg-white transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-[24px] text-center text-xs font-bold text-[#33251F]">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
              className="h-7 w-7 rounded-full flex items-center justify-center text-[#33251F] hover:bg-white transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="font-display text-sm font-bold text-[#33251F]">
            {formatCurrency(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function CartDrawer() {
  const isOpen = useUIStore((s) => s.isCartOpen);
  const closeCart = useUIStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const activePromo = useOrderStore((s) => s.activePromo);

  const restaurantItems = items.filter((i) => i.domain === 'restaurant');
  const groceryItems = items.filter((i) => i.domain === 'grocery');
  const totals = calculateTotals(subtotal, 'standard', activePromo);
  const deliveryFee = totals.deliveryFee;
  const total = totals.total;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#33251F]/45 backdrop-blur-[2px]"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            aria-label="Shopping cart"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FFF7EB] shadow-warm-lg flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E8D8BF] flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-[#33251F]">
                  Your Bunzo Bag
                </h2>
                <p className="text-xs text-[#806D61] mt-0.5">
                  Restaurant & Grocery items together in one basket
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="h-9 w-9 rounded-full bg-[#F8EBD7] hover:bg-[#EFE0C7] flex items-center justify-center text-[#33251F] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body — data-lenis-prevent ensures native smooth scroll inside drawer */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-5 space-y-6"
            >
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-6">
                  <motion.img
                    initial={{ scale: 0.9, y: 8 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    src={HERO_MEDIA.basketCutout}
                    alt="Empty Bunzo picnic basket"
                    className="h-44 w-auto object-contain mb-4 drop-shadow-[0_18px_24px_rgba(51,37,31,0.22)]"
                  />
                  <h3 className="font-display text-2xl font-bold text-[#33251F] mb-2">
                    Your basket is empty!
                  </h3>
                  <p className="text-sm text-[#806D61] max-w-xs mb-6">
                    Tap any dish from our Restaurant or fresh staple from our Corner Shop — watch
                    it fly straight into your open Bunzo basket.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2.5 w-full max-w-xs">
                    <Link to="/restaurant" onClick={closeCart} className="flex-1">
                      <Button fullWidth size="sm" variant="dark">Explore Menu</Button>
                    </Link>
                    <Link to="/grocery" onClick={closeCart} className="flex-1">
                      <Button fullWidth size="sm" variant="green">Visit Shop</Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {restaurantItems.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-[#F8EBD7] border border-[#E7D5B9] rounded-2xl px-4 py-2.5">
                        <div className="flex items-center gap-3">
                          <FoodTrayIcon className="w-14 h-11 shrink-0" />
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C65214]">
                              Restaurant Food Tray
                            </p>
                            <p className="text-xs font-semibold text-[#33251F]">
                              {restaurantItems.length}{' '}
                              {restaurantItems.length === 1 ? 'dish' : 'dishes'} ready
                            </p>
                          </div>
                        </div>
                      </div>
                      <AnimatePresence initial={false}>
                        {restaurantItems.map((item) => (
                          <CartItemRow key={item.id} item={item} />
                        ))}
                      </AnimatePresence>
                    </div>
                  )}

                  {groceryItems.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-[#7DA76C]/14 border border-[#7DA76C]/30 rounded-2xl px-4 py-2.5">
                        <div className="flex items-center gap-3">
                          <GroceryBasketIcon className="w-14 h-11 shrink-0" />
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#416534]">
                              Grocery Shopping Basket
                            </p>
                            <p className="text-xs font-semibold text-[#33251F]">
                              {groceryItems.length}{' '}
                              {groceryItems.length === 1 ? 'item' : 'items'} packed
                            </p>
                          </div>
                        </div>
                      </div>
                      <AnimatePresence initial={false}>
                        {groceryItems.map((item) => (
                          <CartItemRow key={item.id} item={item} />
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="border-t border-[#E8D8BF] bg-[#F8EBD7]/70 px-6 py-5 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#806D61]">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#33251F]">{formatCurrency(subtotal)}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-[#416534]">
                      <span>Discount ({activePromo?.code})</span>
                      <span className="font-bold">−{formatCurrency(totals.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#806D61]">
                    <span>Delivery fee</span>
                    <span className="font-medium text-[#33251F]">
                      {deliveryFee === 0 ? (
                        <span className="text-[#5F884E] font-semibold">Free</span>
                      ) : (
                        formatCurrency(deliveryFee)
                      )}
                    </span>
                  </div>
                  {subtotal < 499 && deliveryFee > 0 && (
                    <p className="text-xs text-[#5F884E] bg-[#7DA76C]/12 rounded-xl px-3 py-2">
                      Add {formatCurrency(499 - subtotal)} more for free neighbourhood delivery!
                    </p>
                  )}
                  <div className="flex justify-between pt-2 border-t border-[#E5D3B8] font-display text-lg font-bold text-[#33251F]">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Link to="/checkout" onClick={closeCart}>
                    <Button variant="dark" fullWidth size="lg">
                      Proceed to Checkout
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-medium text-[#806D61] hover:text-[#D94C36] py-1 transition-colors cursor-pointer"
                  >
                    Clear bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
