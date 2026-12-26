import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CreditCard,
  Loader2,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Store,
  Tag,
  Trash2,
  Truck,
  User,
  UtensilsCrossed,
  Wallet,
  X,
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import {
  AVAILABLE_PROMOS,
  calculateTotals,
  evaluatePromo,
  useOrderStore,
  type DeliveryMethod,
  type PaymentMethod,
} from '@/store/orderStore';
import { useUIStore } from '@/store/uiStore';
import { bunzoApi } from '@/lib/api';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn, formatCurrency } from '@/lib/utils';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  street: z.string().min(4, 'Enter your street address'),
  apartment: z.string().optional(),
  city: z.string().min(2, 'Enter your city'),
  postalCode: z.string().min(3, 'Enter your postal code'),
  instructions: z.string().optional(),
  cardName: z.string().optional(),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const DELIVERY_OPTIONS: {
  id: DeliveryMethod;
  title: string;
  eta: string;
  priceLabel: string;
  icon: typeof Truck;
}[] = [
  {
    id: 'standard',
    title: 'Standard Delivery',
    eta: '30 – 40 min',
    priceLabel: 'Free over ₹499',
    icon: Truck,
  },
  {
    id: 'express',
    title: 'Express Drop',
    eta: '18 – 25 min',
    priceLabel: '₹49',
    icon: UtensilsCrossed,
  },
  {
    id: 'pickup',
    title: 'Corner Shop Pickup',
    eta: 'Ready in 15 min',
    priceLabel: 'Free',
    icon: Store,
  },
];

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
  { id: 'card', label: 'Simulated Card', icon: CreditCard },
  { id: 'wallet', label: 'Digital Wallet', icon: Smartphone },
  { id: 'cash', label: 'Cash on Delivery', icon: Wallet },
];

export function CheckoutPage() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const subtotal = useCartStore((s) => s.getSubtotal());

  const activePromo = useOrderStore((s) => s.activePromo);
  const setActivePromo = useOrderStore((s) => s.setActivePromo);
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const pushToast = useUIStore((s) => s.pushToast);

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: 'Maya Patel',
      email: 'maya@example.com',
      phone: '+1 555 286 9104',
      street: '412 Maplewood Avenue',
      apartment: 'Apt 3B',
      city: 'Ember District',
      postalCode: '10024',
      instructions: 'Please ring the corner buzzer once.',
      cardName: 'Maya Patel',
      cardNumber: '4242 •••• •••• 4242',
      cardExpiry: '08 / 29',
      cardCvc: '424',
    },
  });

  const restaurantItems = items.filter((i) => i.domain === 'restaurant');
  const groceryItems = items.filter((i) => i.domain === 'grocery');
  const totals = calculateTotals(subtotal, deliveryMethod, activePromo);

  const handleApplyPromo = (raw?: string) => {
    const code = raw ?? promoInput;
    const result = evaluatePromo(code, subtotal);
    if (result.error) {
      setPromoError(result.error);
      return;
    }
    setPromoError(null);
    setActivePromo(result.promo);
    setPromoInput('');
    pushToast({
      title: `Promo ${result.promo?.code} applied!`,
      subtitle: result.promo?.label,
      accent: 'green',
    });
  };

  const onSubmit = async (data: CheckoutFormValues) => {
    if (items.length === 0) return;
    setIsSubmittingOrder(true);

    try {
      const apiOrder = await bunzoApi.createOrder({
        customerName: data.fullName,
        customerEmail: data.email,
        customerPhone: data.phone,
        street: data.street,
        apartment: data.apartment,
        city: data.city,
        postalCode: data.postalCode,
        instructions: data.instructions,
        deliveryMethod:
          deliveryMethod === 'express'
            ? 'EXPRESS'
            : deliveryMethod === 'pickup'
              ? 'PICKUP'
              : 'STANDARD',
        paymentMethod:
          paymentMethod === 'wallet'
            ? 'WALLET'
            : paymentMethod === 'cash'
              ? 'CASH'
              : 'CARD',
        promoCode: activePromo?.code,
        items: items.map((i) => ({
          productSlug: i.productId,
          name: i.name,
          domain: i.domain === 'grocery' ? 'GROCERY' : 'RESTAURANT',
          unitPrice: i.price,
          quantity: i.quantity,
          image: i.image,
          unit: i.unit,
          customization: i.customization,
        })),
      });

      const order = placeOrder({
        items,
        customer: {
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
        },
        address: {
          street: data.street,
          apartment: data.apartment,
          city: data.city,
          postalCode: data.postalCode,
          instructions: data.instructions,
        },
        deliveryMethod,
        paymentMethod,
        promoCode: activePromo?.code,
        subtotal: totals.subtotal,
        discount: totals.discount,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
      });

      pushToast({
        title: `Order saved to database!`,
        subtitle: apiOrder.orderNumber,
        accent: 'green',
      });

      clearCart();
      navigate(`/order-confirmation/${order.orderNumber}`);
    } catch (err) {
      pushToast({
        title: 'Could not place order',
        subtitle: err instanceof Error ? err.message : 'Backend API is offline.',
        accent: 'red',
      });
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="pt-32 pb-20 min-h-[78vh] bg-[#F47B35] flex items-center justify-center px-4">
        <div className="bg-[#FFF7EB] rounded-[34px] p-10 sm:p-12 text-center shadow-warm-lg border-2 border-white max-w-lg w-full space-y-5">
          <img
            src={HERO_MEDIA.mascotLogo}
            alt="Bunzo mascot"
            className="h-36 w-auto object-contain mx-auto"
          />
          <h1 className="font-display text-3xl font-bold text-[#33251F]">
            Nothing to check out yet!
          </h1>
          <p className="text-sm text-[#806D61] leading-relaxed">
            Your shared Bunzo bag is empty. Add your favorite dishes from our Restaurant or fresh
            groceries from our Corner Shop first.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link to="/restaurant">
              <Button variant="dark" size="lg" fullWidth>
                Explore Restaurant
              </Button>
            </Link>
            <Link to="/grocery">
              <Button variant="green" size="lg" fullWidth>
                Visit Grocery Shop
              </Button>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/restaurant"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFF7EB] hover:text-[#33251F] bg-[#33251F]/16 hover:bg-[#FFF7EB] px-4 py-2 rounded-full transition-colors mb-7"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <SectionHeading
          eyebrow="One Shared Checkout"
          eyebrowVariant="white"
          tone="onOrange"
          title="Finish Your Bunzo Order."
          description="Restaurant food and neighbourhood groceries packed together in one smooth simulated checkout."
          className="mb-10"
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Customer / Address / Delivery / Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Customer Information */}
            <div className="bg-[#FFF7EB] rounded-[30px] p-6 sm:p-8 shadow-warm-md border-2 border-white space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-[#33251F] text-[#FFF7EB] flex items-center justify-center font-display text-sm font-bold">
                  1
                </span>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#F47B35]" />
                  <h2 className="font-display text-xl font-bold text-[#33251F]">
                    Customer Information
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Full Name
                  </label>
                  <input
                    {...register('fullName')}
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Delivery Address */}
            <div className="bg-[#FFF7EB] rounded-[30px] p-6 sm:p-8 shadow-warm-md border-2 border-white space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-[#33251F] text-[#FFF7EB] flex items-center justify-center font-display text-sm font-bold">
                  2
                </span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#7DA76C]" />
                  <h2 className="font-display text-xl font-bold text-[#33251F]">
                    Delivery Address
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Street Address
                  </label>
                  <input
                    {...register('street')}
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.street && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.street.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Apt / Unit (Optional)
                  </label>
                  <input
                    {...register('apartment')}
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    {...register('postalCode')}
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.postalCode.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    City / Neighbourhood
                  </label>
                  <input
                    {...register('city')}
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    {...register('instructions')}
                    rows={2}
                    className="w-full rounded-2xl bg-white border border-[#E5D3B8] p-3.5 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* 3. Delivery Method */}
            <div className="bg-[#FFF7EB] rounded-[30px] p-6 sm:p-8 shadow-warm-md border-2 border-white space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-[#33251F] text-[#FFF7EB] flex items-center justify-center font-display text-sm font-bold">
                  3
                </span>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#F47B35]" />
                  <h2 className="font-display text-xl font-bold text-[#33251F]">
                    Delivery Method
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DELIVERY_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const active = deliveryMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDeliveryMethod(option.id)}
                      className={cn(
                        'p-4 rounded-2xl border-2 text-left transition-all cursor-pointer space-y-2',
                        active
                          ? 'bg-[#33251F] border-[#33251F] text-[#FFF7EB] shadow-warm-sm'
                          : 'bg-white border-[#E5D3B8] text-[#33251F] hover:border-[#F47B35]',
                      )}
                    >
                      <Icon
                        className={cn('w-5 h-5', active ? 'text-[#F47B35]' : 'text-[#806D61]')}
                      />
                      <div>
                        <p className="font-display text-sm font-bold leading-snug">
                          {option.title}
                        </p>
                        <p className={cn('text-xs mt-0.5', active ? 'text-[#E6D6C3]' : 'text-[#806D61]')}>
                          {option.eta}
                        </p>
                      </div>
                      <p className={cn('text-xs font-bold', active ? 'text-[#7DA76C]' : 'text-[#5F884E]')}>
                        {option.priceLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Payment Simulation */}
            <div className="bg-[#FFF7EB] rounded-[30px] p-6 sm:p-8 shadow-warm-md border-2 border-white space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-[#33251F] text-[#FFF7EB] flex items-center justify-center font-display text-sm font-bold">
                    4
                  </span>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#7DA76C]" />
                    <h2 className="font-display text-xl font-bold text-[#33251F]">
                      Payment Simulation
                    </h2>
                  </div>
                </div>
                <Badge variant="green" className="text-[11px]">
                  Demo Mode · No Real Charge
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PAYMENT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={cn(
                        'flex items-center justify-center gap-2 h-12 px-4 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer',
                        active
                          ? 'bg-[#33251F] border-[#33251F] text-[#FFF7EB]'
                          : 'bg-white border-[#E5D3B8] text-[#33251F] hover:border-[#F47B35]',
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                      Name on Card
                    </label>
                    <input
                      {...register('cardName')}
                      className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                      Card Number (Simulated)
                    </label>
                    <input
                      {...register('cardNumber')}
                      className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                      Expiry
                    </label>
                    <input
                      {...register('cardExpiry')}
                      className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                      CVC
                    </label>
                    <input
                      {...register('cardCvc')}
                      className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] font-mono"
                    />
                  </div>
                </div>
              )}

              <p className="text-xs text-[#806D61] bg-[#F8EBD7] rounded-2xl px-4 py-3 border border-[#E5D3B8]">
                This is a portfolio demonstration project. Clicking <strong>Place Order</strong>{' '}
                simulates a successful order confirmation without processing any real payment.
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Shared Order Summary & Promo Code */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 bg-[#FFF7EB] rounded-[34px] p-6 sm:p-8 shadow-warm-lg border-2 border-white space-y-6 lg:sticky lg:top-28"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#E5D3B8] pb-4">
              <h2 className="font-display text-2xl font-bold text-[#33251F]">Order Summary</h2>
              <Badge variant="dark">{items.reduce((s, i) => s + i.quantity, 0)} items</Badge>
            </div>

            {/* Grouped Items */}
            <div className="space-y-5 max-h-[340px] overflow-y-auto pr-1">
              {restaurantItems.length > 0 && (
                <div className="space-y-2.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#D95B16]">
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    Restaurant Items ({restaurantItems.length})
                  </p>
                  {restaurantItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 bg-white rounded-2xl p-2.5 border border-[#EFE2CE]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#F8EBD7]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-sm font-bold text-[#33251F] truncate">
                          {item.name}
                        </p>
                        {item.customization && item.customization.length > 0 && (
                          <p className="text-[11px] text-[#806D61] truncate">
                            {item.customization.join(' · ')}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-6 w-6 rounded-full bg-[#F8EBD7] flex items-center justify-center cursor-pointer text-[#33251F]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#33251F]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-6 w-6 rounded-full bg-[#F8EBD7] flex items-center justify-center cursor-pointer text-[#33251F]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="font-display text-sm font-bold text-[#33251F]">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#806D61] hover:text-[#D94C36] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {groceryItems.length > 0 && (
                <div className="space-y-2.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5F884E]">
                    <Store className="w-3.5 h-3.5" />
                    Grocery Items ({groceryItems.length})
                  </p>
                  {groceryItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 bg-white rounded-2xl p-2.5 border border-[#EFE2CE]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#F8EBD7]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-sm font-bold text-[#33251F] truncate">
                          {item.name}
                        </p>
                        {item.unit && (
                          <p className="text-[11px] text-[#806D61]">{item.unit}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-6 w-6 rounded-full bg-[#F8EBD7] flex items-center justify-center cursor-pointer text-[#33251F]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#33251F]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-6 w-6 rounded-full bg-[#F8EBD7] flex items-center justify-center cursor-pointer text-[#33251F]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="font-display text-sm font-bold text-[#33251F]">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#806D61] hover:text-[#D94C36] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Promo Code */}
            <div className="space-y-2.5 pt-4 border-t border-[#E5D3B8]">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C4A3F]">
                <Tag className="w-3.5 h-3.5 text-[#F47B35]" />
                Promo Code
              </label>

              {activePromo ? (
                <div className="flex items-center justify-between bg-[#7DA76C]/15 border border-[#7DA76C]/35 rounded-2xl px-4 py-2.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#416534]">
                    <Check className="w-4 h-4" />
                    <span>
                      {activePromo.code} — {activePromo.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePromo(null)}
                    aria-label="Remove promo code"
                    className="text-[#416534] hover:text-[#D94C36] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Try BUNZO10"
                      className="flex-1 h-10 rounded-full bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] uppercase placeholder:normal-case focus:outline-none focus:border-[#F47B35]"
                    />
                    <Button
                      type="button"
                      variant="dark"
                      size="sm"
                      className="h-10"
                      onClick={() => handleApplyPromo()}
                    >
                      Apply
                    </Button>
                  </div>
                  {promoError && <p className="text-xs text-[#D94C36]">{promoError}</p>}
                  <div className="flex flex-wrap gap-1.5">
                    {AVAILABLE_PROMOS.map((p) => (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => handleApplyPromo(p.code)}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#E5D3B8] text-[#5C4A3F] hover:border-[#F47B35] hover:text-[#F47B35] cursor-pointer transition-colors"
                      >
                        {p.code}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2.5 pt-4 border-t border-[#E5D3B8] text-sm">
              <div className="flex justify-between text-[#806D61]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#33251F]">
                  {formatCurrency(totals.subtotal)}
                </span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-[#416534]">
                  <span>Discount ({activePromo?.code})</span>
                  <span className="font-bold">−{formatCurrency(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#806D61]">
                <span>Delivery Fee</span>
                <span className="font-semibold text-[#33251F]">
                  {totals.deliveryFee === 0 ? (
                    <span className="text-[#5F884E]">Free</span>
                  ) : (
                    formatCurrency(totals.deliveryFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t-2 border-dashed border-[#E5D3B8] font-display text-2xl font-bold text-[#33251F]">
                <span>Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <Button
              type="submit"
              variant="dark"
              size="lg"
              fullWidth
              disabled={isSubmittingOrder}
              className="h-14 text-base"
            >
              {isSubmittingOrder ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-[#F47B35]" />
                  Confirming Order...
                </>
              ) : (
                <>
                  Place Order · {formatCurrency(totals.total)}
                </>
              )}
            </Button>
          </motion.aside>
        </form>
      </div>
    </div>
  );
}
