import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Plus, Check, Star, Clock } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { formatCurrency, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
  detailPath?: string;
  className?: string;
}

export function ProductCard({ product, detailPath, className }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const favorites = useUIStore((s) => s.favorites);
  const toggleFavorite = useUIStore((s) => s.toggleFavorite);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);
  const launchFlyToCart = useUIStore((s) => s.launchFlyToCart);
  const pushToast = useUIStore((s) => s.pushToast);

  const isFavorite = favorites.includes(product.id);
  const isGrocery = product.domain === 'grocery';
  const targetUrl =
    detailPath ?? (isGrocery ? `/grocery/${product.id}` : `/restaurant/${product.id}`);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    launchFlyToCart({
      image: product.image,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      accent: isGrocery ? 'green' : 'orange',
    });
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      domain: product.domain,
      price: product.price,
      image: product.image,
      unit: product.unit,
    });
    triggerCartPulse();
    pushToast({
      title: `Added ${product.name}`,
      subtitle: isGrocery ? 'Added to Grocery Basket' : 'Added to Restaurant Order',
      accent: isGrocery ? 'green' : 'orange',
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className={cn(
        'group bg-white rounded-[26px] p-3.5 border border-[#FFF7EB] shadow-warm-md hover:shadow-warm-lg transition-shadow duration-300 flex flex-col h-full',
        className,
      )}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#F8EBD7] mb-4">
        <Link to={targetUrl} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Top Row Badges */}
        <div className="absolute top-3 inset-x-3 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-1.5">
            {product.badge && (
              <Badge variant={isGrocery ? 'green' : 'white'} className="text-[11px] font-bold">
                {product.badge}
              </Badge>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className={cn(
              'pointer-events-auto h-9 w-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-warm-sm',
              isFavorite
                ? 'bg-[#D94C36] text-white scale-105'
                : 'bg-white/92 text-[#33251F] hover:bg-white hover:text-[#D94C36]',
            )}
          >
            <Heart className={cn('w-4 h-4', isFavorite && 'fill-current')} />
          </button>
        </div>

        {/* Bottom Left Meta */}
        {(product.prepTime || product.unit) && (
          <div className="absolute bottom-3 left-3 pointer-events-none">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#33251F]/84 backdrop-blur-sm text-[#FFF7EB] px-2.5 py-1 text-[11px] font-medium">
              {product.prepTime ? (
                <>
                  <Clock className="w-3 h-3 text-[#F47B35]" />
                  {product.prepTime}
                </>
              ) : (
                product.unit
              )}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-1.5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span
            className={cn(
              'text-[11px] font-semibold uppercase tracking-[0.1em]',
              isGrocery ? 'text-[#5F884E]' : 'text-[#D95B16]',
            )}
          >
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#33251F]">
            <Star className="w-3.5 h-3.5 fill-[#F5B52E] text-[#F5B52E]" />
            {product.rating.toFixed(1)}
            <span className="text-[#806D61] font-normal">({product.reviewCount})</span>
          </span>
        </div>

        <Link to={targetUrl}>
          <h3 className="font-display text-lg font-bold text-[#33251F] leading-snug mb-1.5 group-hover:text-[#F47B35] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-[#806D61] leading-relaxed line-clamp-2 mb-4 flex-1">
          {product.shortDescription}
        </p>

        {/* Price & Add Button */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F4E8D6]">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-[#33251F]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#806D61] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleAdd}
            className={cn(
              'inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer border',
              justAdded
                ? 'bg-[#7DA76C] border-[#7DA76C] text-white shadow-green-glow'
                : isGrocery
                  ? 'bg-[#7DA76C] border-[#7DA76C] text-white hover:bg-[#5F884E] shadow-warm-sm'
                  : 'bg-[#FFF7EB] border-[#E7D3B5] text-[#33251F] hover:bg-[#33251F] hover:text-[#FFF7EB] hover:border-[#33251F] shadow-warm-sm',
            )}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
