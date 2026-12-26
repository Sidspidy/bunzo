import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Minus, Plus, Check, ShoppingBasket, MapPin } from 'lucide-react';
import type { GroceryProduct } from '@/data/grocery';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { formatCurrency, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface GroceryProductCardProps {
  product: GroceryProduct;
}

export function GroceryProductCard({ product }: GroceryProductCardProps) {
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const favorites = useUIStore((s) => s.favorites);
  const toggleFavorite = useUIStore((s) => s.toggleFavorite);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const launchFlyToCart = useUIStore((s) => s.launchFlyToCart);
  const pushToast = useUIStore((s) => s.pushToast);

  const isFavorite = favorites.includes(product.id);
  const isOutOfStock = product.availability === 'out-of-stock';

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isOutOfStock) return;
    const rect = e.currentTarget.getBoundingClientRect();
    launchFlyToCart({
      image: product.image,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      accent: 'green',
    });
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      domain: 'grocery',
      price: product.price,
      image: product.image,
      unit: product.unit,
      quantity: qty,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${qty}× ${product.name}`,
      subtitle: `${product.fixtureSlot} · Grocery Basket`,
      accent: 'green',
    });
    setJustAdded(true);
    setQty(1);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="group bg-white rounded-[26px] p-3.5 border border-[#FFF7EB] shadow-warm-md hover:shadow-warm-lg transition-shadow duration-300 flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#F8EBD7] mb-3.5">
        <Link to={`/grocery/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 inset-x-3 flex items-start justify-between gap-2 pointer-events-none">
          <Badge
            variant={
              product.availability === 'in-stock'
                ? 'green'
                : product.availability === 'low-stock'
                  ? 'orange'
                  : 'red'
            }
            className="text-[10px] font-bold bg-white/95"
          >
            {product.availability === 'in-stock'
              ? 'In Stock'
              : product.availability === 'low-stock'
                ? `Only ${product.stockCount} left`
                : 'Sold Out'}
          </Badge>

          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className={cn(
              'pointer-events-auto h-9 w-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer shadow-warm-sm',
              isFavorite
                ? 'bg-[#D94C36] text-white'
                : 'bg-white/92 text-[#33251F] hover:bg-white hover:text-[#D94C36]',
            )}
          >
            <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
          </button>
        </div>

        {/* Fixture Location Pill */}
        <div className="absolute bottom-3 left-3 pointer-events-none">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#33251F]/84 backdrop-blur-sm text-[#FFF7EB] px-2.5 py-1 text-[10px] font-semibold">
            <MapPin className="w-3 h-3 text-[#7DA76C]" />
            {product.fixtureSlot}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="px-1.5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5F884E]">
            {product.category}
          </span>
          <span className="text-xs font-medium text-[#806D61]">{product.unit}</span>
        </div>

        <Link to={`/grocery/${product.id}`}>
          <h3 className="font-display text-lg font-bold text-[#33251F] leading-snug mb-1 group-hover:text-[#5F884E] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-[#806D61] leading-relaxed line-clamp-2 mb-4 flex-1">
          {product.shortDescription}
        </p>

        {/* Price Row */}
        <div className="flex items-baseline justify-between gap-2 mb-3 pt-2.5 border-t border-[#F4E8D6]">
          <span className="font-display text-xl font-bold text-[#33251F]">
            {formatCurrency(product.price)}
          </span>
          <span className="text-[11px] text-[#806D61]">{product.pricePerUnitLabel}</span>
        </div>

        {/* Quantity + Add to Basket */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-full bg-[#F8EBD7] border border-[#E5D3B8] p-0.5">
            <button
              type="button"
              disabled={qty <= 1}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="h-8 w-8 rounded-full flex items-center justify-center text-[#33251F] hover:bg-white disabled:opacity-40 cursor-pointer transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-[24px] text-center text-xs font-bold text-[#33251F]">
              {qty}
            </span>
            <button
              type="button"
              disabled={qty >= product.stockCount}
              onClick={() => setQty((q) => Math.min(product.stockCount, q + 1))}
              aria-label="Increase quantity"
              className="h-8 w-8 rounded-full flex items-center justify-center text-[#33251F] hover:bg-white disabled:opacity-40 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            disabled={isOutOfStock}
            onClick={handleAdd}
            className={cn(
              'flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer disabled:opacity-50',
              justAdded
                ? 'bg-[#33251F] text-[#FFF7EB]'
                : 'bg-[#7DA76C] text-white hover:bg-[#5F884E] shadow-warm-sm',
            )}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBasket className="w-3.5 h-3.5" />
                Add to Basket
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
