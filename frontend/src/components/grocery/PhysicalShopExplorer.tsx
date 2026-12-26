import { motion } from 'framer-motion';
import {
  Leaf,
  Snowflake,
  Croissant,
  Package,
  MapPin,
  ArrowDown,
} from 'lucide-react';
import {
  GROCERY_FIXTURES,
  type GroceryFixture,
  type GrocerySectionId,
} from '@/data/grocery';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface PhysicalShopExplorerProps {
  selectedSection: GrocerySectionId;
  onSelectSection: (sectionId: GrocerySectionId) => void;
  itemCounts: Record<GrocerySectionId, number>;
}

const SECTION_ICONS: Record<GrocerySectionId, typeof Leaf> = {
  'fresh-produce': Leaf,
  'meat-frozen': Snowflake,
  bakery: Croissant,
  'grocery-essentials': Package,
};

const ACCENT_BG: Record<GroceryFixture['accent'], string> = {
  green: 'bg-[#7DA76C] text-white',
  red: 'bg-[#D94C36] text-white',
  orange: 'bg-[#F47B35] text-white',
  amber: 'bg-[#C98E23] text-white',
};

const FIXTURE_FRAME: Record<GroceryFixture['accent'], string> = {
  green: 'border-[#7DA76C]',
  red: 'border-[#D94C36]',
  orange: 'border-[#F47B35]',
  amber: 'border-[#C98E23]',
};

export function PhysicalShopExplorer({
  selectedSection,
  onSelectSection,
  itemCounts,
}: PhysicalShopExplorerProps) {
  const activeFixture =
    GROCERY_FIXTURES.find((f) => f.id === selectedSection) ?? GROCERY_FIXTURES[0];

  return (
    <div className="space-y-7">
      {/* Compact Physical Neighbourhood Shop Interior */}
      <div className="rounded-[36px] bg-[#FFF7EB] border-2 border-white shadow-warm-lg p-5 sm:p-8 relative overflow-hidden">
        {/* Top Shop Awning Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b-2 border-dashed border-[#E5D3B8]">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-2xl bg-[#7DA76C] text-white flex items-center justify-center shadow-green-glow shrink-0">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5F884E]">
                Interactive Corner Shop
              </p>
              <h2 className="font-display text-2xl font-bold text-[#33251F] leading-tight">
                Tap any fixture to browse its shelves
              </h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C4A3F] bg-[#F8EBD7] border border-[#E5D3B8] px-4 py-2 rounded-full w-fit">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7DA76C] animate-pulse" />
            Currently inspecting: <strong className="text-[#33251F]">{activeFixture.title}</strong>
          </div>
        </div>

        {/* 2x2 Physical Shop Floorplan (Baskets / Freezer / Bakery Racks / Wall Shelves) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
          {GROCERY_FIXTURES.map((fixture) => {
            const Icon = SECTION_ICONS[fixture.id];
            const isActive = fixture.id === selectedSection;
            const count = itemCounts[fixture.id] ?? 0;

            return (
              <motion.button
                key={fixture.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectSection(fixture.id)}
                className={cn(
                  'group relative text-left rounded-[28px] overflow-hidden border-[3px] transition-all duration-300 cursor-pointer flex flex-col min-h-[250px] sm:min-h-[270px] bg-[#33251F]',
                  isActive
                    ? cn(FIXTURE_FRAME[fixture.accent], 'shadow-warm-lg ring-4 ring-[#7DA76C]/20')
                    : 'border-[#E7D5B9] shadow-warm-sm hover:border-[#33251F]/40',
                )}
              >
                <img
                  src={fixture.image}
                  alt={fixture.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-106 opacity-88"
                />
                <div
                  className={cn(
                    'absolute inset-0 transition-opacity duration-300',
                    isActive
                      ? 'bg-gradient-to-t from-[#241A15]/92 via-[#241A15]/48 to-transparent'
                      : 'bg-gradient-to-t from-[#33251F]/88 via-[#33251F]/45 to-[#33251F]/15',
                  )}
                />

                {/* Top Fixture Code + Hotspot */}
                <div className="relative z-10 p-5 flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-warm-sm',
                      ACCENT_BG[fixture.accent],
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {fixture.fixtureType}
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF7EB]/92 text-[#33251F] text-[11px] font-bold shadow-warm-sm">
                    {fixture.fixtureCode}
                  </span>
                </div>

                {/* Center Pulsing Hotspot Indicator */}
                <div className="relative z-10 flex-1 flex items-center justify-center pointer-events-none">
                  <div
                    className={cn(
                      'h-12 w-12 rounded-full flex items-center justify-center border-2 border-white transition-all duration-300',
                      isActive
                        ? 'bg-[#FFF7EB] text-[#33251F] scale-110 shadow-warm-lg'
                        : 'bg-white/25 text-white backdrop-blur-sm group-hover:bg-white/40',
                    )}
                  >
                    {isActive ? (
                      <ArrowDown className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                </div>

                {/* Bottom Info */}
                <div className="relative z-10 p-5 pt-0 space-y-2">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white leading-tight">
                        {fixture.title}
                      </h3>
                      <p className="text-xs text-[#FFF7EB]/85 mt-0.5">{fixture.subtitle}</p>
                    </div>
                    <Badge variant="white" className="shrink-0 text-[11px]">
                      {count} items
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {fixture.subLabels.map((label) => (
                      <span
                        key={label}
                        className="text-[10px] font-semibold text-[#FFF7EB]/90 bg-white/14 backdrop-blur-sm border border-white/18 px-2.5 py-0.5 rounded-full"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Little Store Entrance Walkway Strip */}
        <div className="mt-6 pt-4 border-t border-[#E5D3B8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#806D61]">
          <span className="font-semibold text-[#33251F]">
            Compact corner floorplan · ~40 steps front to back
          </span>
          <div className="flex items-center gap-4">
            <span>Fresh deliveries: 7:00 AM daily</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Shared checkout with Bunzo Restaurant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
