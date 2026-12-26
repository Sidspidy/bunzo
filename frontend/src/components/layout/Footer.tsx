import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';
import { HERO_MEDIA } from '@/data/catalog';

export function Footer() {
  return (
    <footer className="relative bg-[#1A110E] text-[#FFF7EB] pt-16 pb-28 md:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Warm Espresso Tabletop Lighting */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[280px] rounded-full bg-[#F47B35]/14 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Physical Printed Shop Visiting Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1 }}
          whileHover={{ rotate: 0, y: -4 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="relative bg-[#FFF4DC] text-[#33251F] rounded-[30px] p-4 sm:p-5 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.65)] border border-white/80"
        >
          {/* Inner Embossed Dashed Border */}
          <div className="rounded-[22px] border-2 border-dashed border-[#33251F]/22 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center relative">
            {/* Corner Stamp */}
            <span className="hidden sm:inline-block absolute top-5 right-6 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-[#C65214] border border-[#C65214]/40 px-2.5 py-0.5 rounded-full">
              Est. 2026
            </span>

            {/* Left Half — Brand Identity Side */}
            <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left md:border-r md:border-[#33251F]/16 md:pr-8 space-y-4">
              <Link to="/" className="inline-block">
                <img
                  src={HERO_MEDIA.mascotLogo}
                  alt="BUNZO"
                  className="h-24 sm:h-28 w-auto object-contain drop-shadow-[0_10px_18px_rgba(51,37,31,0.16)]"
                />
              </Link>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-none text-[#33251F]">
                  BUNZO
                </p>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F47B35] mt-1.5">
                  Eat. Explore. Create.
                </p>
              </div>
              <p className="text-xs text-[#806D61] leading-relaxed max-w-[220px]">
                Kitchen &amp; neighbourhood corner market under one warm roof.
              </p>
            </div>

            {/* Right Half — Contact & Quick Directory Side */}
            <div className="md:col-span-7 space-y-6">
              <ul className="divide-y divide-[#33251F]/12 text-sm">
                <li className="py-2.5 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#7DA76C] shrink-0" />
                  <span className="font-medium">248 Market Corner, Ember District</span>
                </li>
                <li className="py-2.5 flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#F47B35] shrink-0" />
                  <span className="font-medium">Open Daily · 8:00 AM – 11:00 PM</span>
                </li>
                <li className="py-2.5 flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F47B35] shrink-0" />
                  <span className="font-medium">+91 98765 43210</span>
                </li>
                <li className="py-2.5 flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#D94C36] shrink-0" />
                  <span className="font-medium">hello@bunzo.kitchen</span>
                </li>
              </ul>

              {/* Compact Single-Row Directory & Socials */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <nav
                  aria-label="Footer links"
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-wider text-[#5C4A3F]"
                >
                  <Link to="/" className="hover:text-[#F47B35] transition-colors">Home</Link>
                  <Link to="/restaurant" className="hover:text-[#F47B35] transition-colors">Menu</Link>
                  <Link to="/burger-builder" className="hover:text-[#F47B35] transition-colors">Builder</Link>
                  <Link to="/grocery" className="hover:text-[#5F884E] transition-colors">Grocery</Link>
                  <Link to="/admin" className="hover:text-[#33251F] transition-colors">Admin</Link>
                </nav>

                <div className="flex items-center gap-2">
                  {[
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Twitter, label: 'Twitter' },
                    { icon: Youtube, label: 'YouTube' },
                  ].map(({ icon: Icon, label }) => (
                    <a
                      key={label}
                      href={`#${label.toLowerCase()}`}
                      aria-label={label}
                      onClick={(e) => e.preventDefault()}
                      className="h-8 w-8 rounded-full bg-[#33251F] text-[#FFF4DC] hover:bg-[#F47B35] hover:text-white flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-[11px] text-[#E6D6C3]/60 mt-8 tracking-wide">
          © {new Date().getFullYear()} BUNZO Kitchen &amp; Market. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
