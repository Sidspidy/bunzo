import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Heart,
  User,
  Home,
  UtensilsCrossed,
  Store,
  Info,
} from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';
import { HERO_MEDIA } from '@/data/catalog';

const NAV_LINKS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Restaurant', to: '/restaurant', icon: UtensilsCrossed },
  { label: 'Grocery', to: '/grocery', icon: Store },
  { label: 'About', to: '/about', icon: Info },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const openSearch = useUIStore((s) => s.openSearch);
  const favoritesCount = useUIStore((s) => s.favorites.length);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-40 transition-all duration-300',
          isScrolled
            ? 'bg-[#33251F]/92 backdrop-blur-md shadow-warm-sm py-2.5'
            : 'bg-transparent py-4',
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Bunzo Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF7EB] rounded-2xl"
            aria-label="Bunzo Home"
          >
            <img
              src={HERO_MEDIA.mascotLogo}
              alt="Bunzo logo"
              className={cn(
                'w-auto object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-[0_4px_12px_rgba(51,37,31,0.22)]',
                isScrolled ? 'h-10 sm:h-11' : 'h-12 sm:h-14',
              )}
            />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 bg-[#33251F]/16 border border-white/20 rounded-full p-1.5 backdrop-blur-sm"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'relative px-5 py-2 text-sm font-semibold rounded-full transition-colors duration-200',
                    isActive
                      ? 'text-[#33251F]'
                      : 'text-[#FFF7EB] hover:text-white',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="bunzo-active-nav"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#FFF7EB] rounded-full shadow-warm-sm"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search food and groceries"
              className="h-10 w-10 rounded-full flex items-center justify-center text-[#FFF7EB] hover:bg-white/18 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/favorites"
              aria-label="Favorites"
              className="relative h-10 w-10 rounded-full flex items-center justify-center text-[#FFF7EB] hover:bg-white/18 transition-colors"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#33251F] ring-2 ring-[#F47B35]" />
              )}
            </Link>

            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? 'Account profile' : 'Sign in'}
              className="hidden sm:flex h-10 w-10 rounded-full items-center justify-center text-[#FFF7EB] hover:bg-white/18 transition-colors"
            >
              {user ? (
                <span className="h-8 w-8 rounded-full bg-[#33251F] text-[#FFF7EB] text-xs font-display font-bold flex items-center justify-center border border-white/30">
                  {user.fullName.charAt(0).toUpperCase()}
                </span>
              ) : (
                <User className="w-5 h-5" />
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 bg-[#33251F]/95 backdrop-blur-md text-[#FFF7EB] rounded-full px-3 py-2 shadow-warm-lg border border-white/10"
      >
        <div className="flex items-center justify-around">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1 rounded-full transition-colors',
                  isActive ? 'text-[#F47B35]' : 'text-[#FFF7EB]/75',
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium">{link.label}</span>
              </Link>
            );
          })}
          <Link
            to="/account"
            className={cn(
              'flex flex-col items-center gap-0.5 px-3 py-1 rounded-full transition-colors',
              location.pathname === '/account'
                ? 'text-[#F47B35]'
                : 'text-[#FFF7EB]/75',
            )}
          >
            <User className="w-4 h-4" />
            <span className="text-[10px] font-medium">Account</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
