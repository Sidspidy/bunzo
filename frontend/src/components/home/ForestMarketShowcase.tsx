import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useGrocerySectionsQuery } from '@/hooks/useBunzoData';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ApiOfflineCard, ProductGridSkeleton } from '@/components/ui/ApiStateBanner';

export function ForestMarketShowcase() {
  const { data: sections, isLoading, isError, refetch } = useGrocerySectionsQuery();

  return (
    <section className="relative py-20 lg:py-24 bg-[#1F2E1C] text-[#FFF7EB] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#7DA76C]/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <Badge
              variant="white"
              className="bg-[#7DA76C]/22 text-[#CDE9BF] border border-[#7DA76C]/40 uppercase tracking-[0.14em]"
            >
              Corner Grocery
            </Badge>
            <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[0.95]">
              A Tiny Corner <span className="text-[#9FD08B]">Grocery.</span>
            </h2>
          </div>

          <Link to="/grocery" className="shrink-0">
            <Button variant="green" size="lg">
              Visit Bunzo Market
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : isError ? (
          <ApiOfflineCard
            title="Bunzo Market is offline"
            message="Start the NestJS backend to load live physical shop fixtures from PostgreSQL."
            onRetry={() => refetch()}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {(sections ?? []).map((section, idx) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Link
                  to={`/grocery?section=${section.id}`}
                  className="group relative block rounded-[28px] overflow-hidden min-h-[280px] border border-white/15 hover:border-[#9FD08B] transition-all duration-300 shadow-warm-lg"
                >
                  <img
                    src={section.image}
                    alt={section.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131C11]/95 via-[#131C11]/40 to-transparent" />

                  <div className="relative z-10 h-full min-h-[280px] p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-[#FFF7EB]/16 backdrop-blur-md text-[#FFF7EB] border border-white/20 px-2.5 py-1 rounded-full">
                        <MapPin className="w-3 h-3 text-[#9FD08B]" />
                        {section.fixtureCode}
                      </span>
                      <span className="h-9 w-9 rounded-full bg-[#FFF7EB] text-[#1F2E1C] flex items-center justify-center group-hover:bg-[#9FD08B] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#9FD08B]">
                        {section.fixtureType}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-white leading-tight">
                        {section.title}
                      </h3>
                      <p className="text-xs text-[#E6EFE0]/80">{section.itemCount} items inside</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
