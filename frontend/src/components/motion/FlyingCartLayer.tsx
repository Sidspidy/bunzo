import { AnimatePresence, motion } from 'framer-motion';
import { useUIStore, type FlyingItem } from '@/store/uiStore';

function FlyingThumbnail({ item }: { item: FlyingItem }) {
  const removeFlyingItem = useUIStore((s) => s.removeFlyingItem);
  const triggerCartPulse = useUIStore((s) => s.triggerCartPulse);

  // Drop straight INTO the open mouth of the bottom-right Bunzo picnic basket!
  const basketEl = document.getElementById('bunzo-floating-basket');
  const rect = basketEl?.getBoundingClientRect();
  const targetX = rect ? rect.left + rect.width * 0.52 : window.innerWidth - 78;
  const targetY = rect ? rect.top + rect.height * 0.44 : window.innerHeight - 86;

  // Playful high arc peaking above both start and basket so it drops clearly inside
  const midX = (item.startX + targetX) / 2;
  const midY = Math.min(item.startY, targetY) - 130;

  return (
    <motion.div
      initial={{
        x: item.startX - 28,
        y: item.startY - 28,
        scale: 1,
        opacity: 1,
        rotate: 0,
      }}
      animate={{
        x: [item.startX - 28, midX - 28, targetX - 22],
        y: [item.startY - 28, midY - 28, targetY - 22],
        scale: [1, 1.25, 0.35],
        opacity: [1, 1, 0.1],
        rotate: [0, 18, -14],
      }}
      transition={{
        duration: 1.55,
        ease: [0.22, 1, 0.36, 1],
        times: [0, 0.48, 1],
      }}
      onAnimationComplete={() => {
        removeFlyingItem(item.id);
        triggerCartPulse();
      }}
      className="fixed top-0 left-0 z-[100] pointer-events-none"
    >
      <div
        className={`w-14 h-14 rounded-2xl overflow-hidden shadow-warm-lg border-[3px] ${
          item.accent === 'green' ? 'border-[#7DA76C]' : 'border-[#FFF7EB]'
        }`}
      >
        <img src={item.image} alt="" className="w-full h-full object-cover" />
      </div>
    </motion.div>
  );
}

export function FlyingCartLayer() {
  const flyingItems = useUIStore((s) => s.flyingItems);

  return (
    <AnimatePresence>
      {flyingItems.map((item) => (
        <FlyingThumbnail key={item.id} item={item} />
      ))}
    </AnimatePresence>
  );
}
