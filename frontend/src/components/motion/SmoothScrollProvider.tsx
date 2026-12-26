import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUIStore } from '@/store/uiStore';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const isCartOpen = useUIStore((s) => s.isCartOpen);
  const isSearchOpen = useUIStore((s) => s.isSearchOpen);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    (window as Window & { __bunzoLenis?: Lenis }).__bunzoLenis = lenis;

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as Window & { __bunzoLenis?: Lenis }).__bunzoLenis;
    };
  }, []);

  // Pause Lenis background scroll whenever Cart Drawer or Search Modal is open
  useEffect(() => {
    const lenis = (window as Window & { __bunzoLenis?: Lenis }).__bunzoLenis;
    const locked = isCartOpen || isSearchOpen;

    if (locked) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isCartOpen, isSearchOpen]);

  useEffect(() => {
    // Ensure any previous route's ScrollTriggers are cleaned up cleanly
    const lenis = (window as Window & { __bunzoLenis?: Lenis }).__bunzoLenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return <>{children}</>;
}
