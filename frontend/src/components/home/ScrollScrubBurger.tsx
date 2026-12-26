import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';

const INGREDIENT_STORY = [
  { num: '01', name: 'Toasted Brioche Bun', note: 'Soft & Golden', dot: '#E79A43' },
  { num: '02', name: 'Signature Ember Sauce', note: 'Smoky & Creamy', dot: '#F47B35' },
  { num: '03', name: 'Fresh Market Lettuce', note: 'Crisp & Green', dot: '#7DA76C' },
  { num: '04', name: 'Juicy Heirloom Tomato', note: 'Fresh & Tangy', dot: '#D94C36' },
  { num: '05', name: 'Double Smash Patty', note: 'Seared Lacy Edges', dot: '#5C3422' },
];

export function ScrollScrubBurger() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const manualTargetRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const jumpToLayer = (idx: number) => {
    setActiveIndex(idx);
    const ratio = idx / Math.max(1, INGREDIENT_STORY.length - 1);
    manualTargetRef.current = ratio;
    const video = videoRef.current;
    if (video && video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = ratio * (video.duration - 0.04);
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || prefersReduced) return;

    let target = 0;
    let current = 0;
    let rafId = 0;

    const updateTarget = () => {
      manualTargetRef.current = null;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height + window.innerHeight * 0.5);
      const raw = (window.innerHeight * 0.85 - rect.top) / total;
      target = Math.min(1, Math.max(0, raw));
    };

    const tick = () => {
      const effectiveTarget = manualTargetRef.current ?? target;
      current += (effectiveTarget - current) * 0.14;
      if (video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const nextTime = current * (video.duration - 0.04);
        if (Math.abs(video.currentTime - nextTime) > 0.015) {
          video.currentTime = nextTime;
        }
      }
      if (manualTargetRef.current === null) {
        const stepIdx = Math.min(
          INGREDIENT_STORY.length - 1,
          Math.floor(current * INGREDIENT_STORY.length),
        );
        setActiveIndex((prev) => (prev === stepIdx ? prev : stepIdx));
      }
      rafId = window.requestAnimationFrame(tick);
    };

    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ingredient-story"
      className="relative py-16 lg:py-24 bg-[#F47B35] text-[#FFF7EB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Story Column (Smash Theory Framing) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#33251F]">
                The Ingredient Story
              </span>
              <span className="h-px w-10 bg-[#33251F]/35" />
            </div>

            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl tracking-[-0.03em] leading-[0.95]">
              <span className="block text-[#FFF7EB]">Greatness</span>
              <span className="block text-[#FFF7EB]">Is Built</span>
              <span className="block text-[#33251F]">Layer By Layer.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#FFF7EB]/92 leading-relaxed max-w-sm">
              From warm sesame brioche to our signature ember sauce, every layer is crafted for
              perfect crunch, melt, and balance.
            </p>

            {/* Step Indicator 01 — 02 — 03 — 04 — 05 (Clickable) */}
            <div className="flex items-center gap-2 pt-2">
              {INGREDIENT_STORY.map((step, idx) => (
                <div key={step.num} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => jumpToLayer(idx)}
                    className={`font-display text-xs font-bold px-2 py-0.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[#33251F] text-[#FFF7EB] scale-110'
                        : 'text-[#FFF7EB]/70 hover:text-white'
                    }`}
                  >
                    {step.num}
                  </button>
                  {idx < INGREDIENT_STORY.length - 1 && (
                    <span className="w-4 h-px bg-[#FFF7EB]/35" />
                  )}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to="/burger-builder">
                <Button size="md" variant="primary">
                  Build Your Burger
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Center Borderless Video Canvas (Seamlessly Matches #F47B35 Background) */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <video
              ref={videoRef}
              src="/assets/burger-scrub.mp4"
              poster={HERO_MEDIA.burgerExplodedCutout}
              muted
              playsInline
              preload="auto"
              className="w-full max-w-[380px] aspect-[4/5] object-cover object-center bg-[#F47B35]"
              style={{
                maskImage:
                  'radial-gradient(ellipse 76% 86% at 50% 50%, black 60%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 86% at 50% 50%, black 60%, transparent 100%)',
              }}
            />
          </div>

          {/* Right Stacked Ingredient Rows with Click-to-Jump Control */}
          <div className="lg:col-span-4 space-y-3.5">
            {INGREDIENT_STORY.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => jumpToLayer(idx)}
                  className={`w-full text-left flex items-center gap-3.5 transition-all duration-300 cursor-pointer ${
                    isActive ? 'translate-x-1' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`hidden lg:block h-px transition-all duration-300 ${
                      isActive ? 'w-8 bg-[#FFF7EB]' : 'w-4 bg-[#FFF7EB]/40'
                    }`}
                  />
                  <div
                    className={`flex-1 flex items-center gap-3.5 rounded-2xl px-4 py-3 transition-all duration-300 ${
                      isActive
                        ? 'bg-[#33251F] text-[#FFF7EB] shadow-warm-md'
                        : 'bg-[#FFF7EB]/16 text-[#FFF7EB]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 ring-2 ring-white/40"
                      style={{ backgroundColor: item.dot }}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold leading-tight truncate">
                        {item.name}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isActive ? 'text-[#E6D6C3]' : 'text-[#FFF7EB]/80'
                        }`}
                      >
                        {item.note}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
