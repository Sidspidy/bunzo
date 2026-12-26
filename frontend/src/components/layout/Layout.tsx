import { Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from '@/components/shop/CartDrawer';
import { SearchModal } from '@/components/shop/SearchModal';
import { FlyingCartLayer } from '@/components/motion/FlyingCartLayer';
import { FloatingBagDock } from '@/components/shop/FloatingBagDock';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/lib/utils';

export function Layout() {
  const toasts = useUIStore((s) => s.toasts);
  const dismissToast = useUIStore((s) => s.dismissToast);

  return (
    <div className="min-h-screen flex flex-col bg-[#F47B35] text-[#FFF7EB]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      <FlyingCartLayer />
      <FloatingBagDock />

      {/* Animated Toast Feedback Stack — Bottom Left so it never overlaps the Basket */}
      <div
        aria-live="polite"
        className="fixed bottom-20 md:bottom-6 left-4 sm:left-6 z-50 flex flex-col gap-2.5 pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="pointer-events-auto flex items-center gap-3 bg-[#33251F] text-[#FFF7EB] px-4 py-3 rounded-2xl shadow-warm-lg border border-white/10 min-w-[260px]"
            >
              <CheckCircle2
                className={cn(
                  'w-5 h-5 shrink-0',
                  toast.accent === 'green'
                    ? 'text-[#7DA76C]'
                    : toast.accent === 'red'
                      ? 'text-[#D94C36]'
                      : 'text-[#F47B35]',
                )}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold leading-tight">{toast.title}</p>
                {toast.subtitle && (
                  <p className="text-xs text-[#E6D6C3] mt-0.5">{toast.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
