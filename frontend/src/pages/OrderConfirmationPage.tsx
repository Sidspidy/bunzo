import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ChefHat,
  PackageCheck,
  Truck,
  ArrowRight,
  UtensilsCrossed,
  Store,
  MapPin,
} from 'lucide-react';
import { useOrderStore } from '@/store/orderStore';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatCurrency } from '@/lib/utils';

const STATUS_STEPS = [
  { id: 'confirmed', label: 'Order Placed', icon: CheckCircle2 },
  { id: 'preparing', label: 'Kitchen & Market Prep', icon: ChefHat },
  { id: 'out-for-delivery', label: 'Out for Delivery', icon: Truck },
  { id: 'delivered', label: 'Delivered', icon: PackageCheck },
];

export function OrderConfirmationPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const order = useOrderStore((s) =>
    orderNumber ? s.getOrderByNumber(orderNumber) : undefined,
  );

  if (!order) {
    return (
      <section className="pt-32 pb-20 min-h-[76vh] bg-[#F47B35] flex items-center justify-center px-4">
        <div className="bg-[#FFF7EB] rounded-[32px] p-10 text-center shadow-warm-lg max-w-md w-full space-y-5">
          <img
            src={HERO_MEDIA.mascotLogo}
            alt="Bunzo mascot"
            className="h-32 w-auto object-contain mx-auto"
          />
          <h1 className="font-display text-3xl font-bold text-[#33251F]">Order Not Found</h1>
          <p className="text-sm text-[#806D61]">
            We couldn&apos;t find that order confirmation in this browser session.
          </p>
          <Link to="/">
            <Button variant="dark" size="lg">
              Back to Homepage
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  const restaurantItems = order.items.filter((i) => i.domain === 'restaurant');
  const groceryItems = order.items.filter((i) => i.domain === 'grocery');

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen relative overflow-hidden">
      {/* Subtle decorative celebratory circles */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.25 }}
        transition={{ duration: 0.7 }}
        aria-hidden="true"
        className="absolute top-24 left-[12%] w-24 h-24 rounded-full bg-[#FFF7EB] blur-xl pointer-events-none"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.22 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        aria-hidden="true"
        className="absolute top-40 right-[10%] w-32 h-32 rounded-full bg-[#7DA76C] blur-2xl pointer-events-none"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7">
        {/* Celebration Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="bg-[#FFF7EB] rounded-[36px] p-8 sm:p-12 shadow-warm-lg border-2 border-white text-center space-y-5"
        >
          <motion.img
            src={HERO_MEDIA.mascotLogo}
            alt="Chef Bunzo celebrating your order"
            initial={{ y: -20, rotate: -6, scale: 0.85 }}
            animate={{ y: [0, -8, 0], rotate: [0, 3, -2, 0], scale: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="h-36 sm:h-44 w-auto object-contain mx-auto drop-shadow-[0_14px_24px_rgba(51,37,31,0.18)]"
          />

          <div className="flex justify-center">
            <Badge variant="green" className="px-4 py-1.5 text-xs uppercase tracking-[0.12em]">
              <CheckCircle2 className="w-4 h-4" />
              Simulated Order Confirmed
            </Badge>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#33251F] leading-tight">
            Chef Bunzo Is On It!
          </h1>

          <p className="text-base text-[#5C4A3F] max-w-lg mx-auto">
            Thanks, <strong>{order.customer.fullName}</strong>! We&apos;ve sent a simulated
            confirmation to <strong>{order.customer.email}</strong>.
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 bg-white border-2 border-dashed border-[#E5D3B8] rounded-2xl px-6 py-3.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#806D61]">
              Order Number
            </span>
            <span className="font-display text-2xl font-bold text-[#F47B35] tracking-wider">
              {order.orderNumber}
            </span>
          </div>

          {/* Simulated Live Status Tracker */}
          <div className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STATUS_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isDone = index <= 1;
                return (
                  <div
                    key={step.id}
                    className={`rounded-2xl p-3.5 border text-center transition-all ${
                      isDone
                        ? 'bg-[#33251F] text-[#FFF7EB] border-[#33251F] shadow-warm-sm'
                        : 'bg-white text-[#806D61] border-[#E5D3B8]'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mx-auto mb-1.5 ${
                        isDone ? 'text-[#7DA76C]' : 'text-[#806D61]'
                      }`}
                    />
                    <p className="text-xs font-semibold leading-tight">{step.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Order Receipt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-[#FFF7EB] rounded-[34px] p-6 sm:p-10 shadow-warm-lg border-2 border-white space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D3B8] pb-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#33251F]">Purchased Items</h2>
              <p className="text-xs text-[#806D61] mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#7DA76C]" />
                {order.deliveryMethod === 'pickup'
                  ? 'Corner Shop Pickup — 248 Market Corner'
                  : `${order.address.street}${order.address.apartment ? `, ${order.address.apartment}` : ''}, ${order.address.city} ${order.address.postalCode}`}
              </p>
            </div>
            <Badge variant="orange" className="w-fit capitalize">
              {order.deliveryMethod} · {order.paymentMethod}
            </Badge>
          </div>

          <div className="space-y-5">
            {restaurantItems.length > 0 && (
              <div className="space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#D95B16]">
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  Restaurant Kitchen
                </p>
                {restaurantItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-white rounded-2xl p-3 border border-[#EFE2CE]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover bg-[#F8EBD7] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#33251F] truncate">
                          {item.quantity}× {item.name}
                        </p>
                        {item.customization && item.customization.length > 0 && (
                          <p className="text-[11px] text-[#806D61] truncate">
                            {item.customization.join(' · ')}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="font-display text-sm font-bold text-[#33251F] shrink-0">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {groceryItems.length > 0 && (
              <div className="space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#5F884E]">
                  <Store className="w-3.5 h-3.5" />
                  Bunzo Grocery Shop
                </p>
                {groceryItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-white rounded-2xl p-3 border border-[#EFE2CE]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover bg-[#F8EBD7] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#33251F] truncate">
                          {item.quantity}× {item.name}
                        </p>
                        {item.unit && (
                          <p className="text-[11px] text-[#806D61]">{item.unit}</p>
                        )}
                      </div>
                    </div>
                    <span className="font-display text-sm font-bold text-[#33251F] shrink-0">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Totals */}
          <div className="pt-4 border-t-2 border-dashed border-[#E5D3B8] space-y-2 text-sm">
            <div className="flex justify-between text-[#806D61]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#33251F]">
                {formatCurrency(order.subtotal)}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#416534]">
                <span>Promo Discount ({order.promoCode})</span>
                <span className="font-bold">−{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#806D61]">
              <span>Delivery Fee</span>
              <span className="font-semibold text-[#33251F]">
                {order.deliveryFee === 0 ? 'Free' : formatCurrency(order.deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between pt-2 font-display text-2xl font-bold text-[#33251F]">
              <span>Total Paid (Simulated)</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link to="/" className="flex-1">
              <Button variant="dark" size="lg" fullWidth>
                Continue Shopping
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/restaurant">
              <Button variant="secondary" size="lg" fullWidth>
                Restaurant
              </Button>
            </Link>
            <Link to="/grocery">
              <Button variant="green" size="lg" fullWidth>
                Grocery Shop
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
