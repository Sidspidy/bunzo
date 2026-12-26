import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, UtensilsCrossed, Store } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { HERO_MEDIA } from '@/data/catalog';

interface PhasePlaceholderPageProps {
  phase: string;
  title: string;
  description: string;
  accent?: 'orange' | 'green' | 'red';
}

export function PhasePlaceholderPage({
  phase,
  title,
  description,
  accent = 'orange',
}: PhasePlaceholderPageProps) {
  return (
    <section className="pt-32 pb-20 min-h-[76vh] flex items-center bg-[#F47B35] bg-cream-dots">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="inline-flex flex-col items-center gap-4"
        >
          <img
            src={HERO_MEDIA.mascotLogo}
            alt="Bunzo mascot"
            className="h-32 w-auto object-contain drop-shadow-[0_12px_24px_rgba(51,37,31,0.22)]"
          />
          <Badge variant={accent === 'green' ? 'green' : 'white'} className="uppercase tracking-[0.12em]">
            {phase}
          </Badge>
        </motion.div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#FFF7EB] leading-tight">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[#FFF7EB]/90 leading-relaxed max-w-xl mx-auto">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link to="/">
            <Button size="lg">
              <ArrowLeft className="w-4 h-4" />
              Back to Homepage
            </Button>
          </Link>
          <Link to="/restaurant">
            <Button variant="secondary" size="lg">
              <UtensilsCrossed className="w-4 h-4 text-[#F47B35]" />
              Restaurant
            </Button>
          </Link>
          <Link to="/grocery">
            <Button variant="secondary" size="lg">
              <Store className="w-4 h-4 text-[#7DA76C]" />
              Grocery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
