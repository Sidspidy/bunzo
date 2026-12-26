import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, Phone, UtensilsCrossed, Store } from 'lucide-react';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';

const VALUES = [
  {
    num: '01',
    title: 'Fresh First',
    text: 'Every beef patty is smashed to order on a hot griddle, every sourdough crust rests 48 hours, and every produce crate is packed each morning.',
  },
  {
    num: '02',
    title: 'Neighbourhood Scale',
    text: 'No warehouse aisles or impersonal checkouts — just a warm corner grocery stocked with real daily staples, bakery loaves, and house-bottled sauces.',
  },
  {
    num: '03',
    title: 'One Shared Basket',
    text: 'Pair a hot burger and crispy fries with fresh vine tomatoes and brioche buns in a single trip and a single checkout.',
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#1A110E] text-[#FFF7EB] pt-24 pb-24">
      {/* Opening Story Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-display font-bold uppercase text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.95]">
              Good Food. <br />
              <span className="text-[#F47B35]">Good Neighbours.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#E6D6C3] leading-relaxed max-w-xl">
              BUNZO started on a simple corner idea: bring a fire-grilled comfort kitchen and a
              welcoming neighbourhood grocery shop under one warm roof. Grab dinner hot off the
              griddle, pick up ingredients to cook tomorrow, and carry it all in one basket.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link to="/restaurant">
                <Button size="lg" variant="primary">
                  <UtensilsCrossed className="w-4 h-4 text-[#F47B35]" />
                  Explore Menu
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/grocery">
                <Button size="lg" variant="green">
                  <Store className="w-4 h-4" />
                  Visit Bunzo Market
                </Button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col items-center justify-center bg-[#FFF4DC] rounded-[36px] p-10 shadow-warm-lg border-2 border-white"
          >
            <img
              src={HERO_MEDIA.mascotLogo}
              alt="BUNZO"
              className="w-60 sm:w-72 h-auto object-contain drop-shadow-[0_14px_22px_rgba(51,37,31,0.18)]"
            />
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#F47B35] mt-4">
              Eat · Explore · Create
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map((val) => (
            <div
              key={val.num}
              className="bg-white/[0.05] border border-white/12 rounded-[28px] p-7 space-y-3"
            >
              <span className="font-display text-sm font-bold text-[#F47B35]">{val.num}</span>
              <h2 className="font-display text-2xl font-bold text-[#FFF7EB]">{val.title}</h2>
              <p className="text-sm text-[#E6D6C3]/85 leading-relaxed">{val.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visit Us Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="rounded-[34px] bg-[#1F2E1C] border border-white/14 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-[-0.02em]">
              Stop By The Corner Shop
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#E6EFE0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9FD08B] shrink-0 mt-0.5" />
                <span>248 Market Corner, Ember District</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F47B35] shrink-0 mt-0.5" />
                <span>Open Daily · 8:00 AM – 11:00 PM</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F47B35] shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center gap-4">
            <img
              src={HERO_MEDIA.heroBurgerCutout}
              alt="Bunzo signature burger"
              className="w-32 sm:w-40 h-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.4)]"
            />
            <img
              src={HERO_MEDIA.basketCutout}
              alt="Bunzo picnic basket"
              className="w-28 sm:w-36 h-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
