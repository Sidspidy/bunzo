import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Loader2, LogIn, UserPlus } from 'lucide-react';
import { bunzoApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = loginSchema.extend({
  fullName: z.string().min(2, 'Enter your full name'),
  phone: z.string().optional(),
});

type AuthFormValues = {
  fullName?: string;
  phone?: string;
  email: string;
  password: string;
};

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore((s) => s.setAuth);
  const pushToast = useUIStore((s) => s.pushToast);

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const from = (location.state as { from?: string } | null)?.from || '/account';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
  });

  const onSubmit = async (values: AuthFormValues) => {
    setServerError(null);
    setSubmitting(true);
    try {
      const res = isRegister
        ? await bunzoApi.register({
            fullName: values.fullName || '',
            email: values.email,
            phone: values.phone,
            password: values.password,
          })
        : await bunzoApi.login({
            email: values.email,
            password: values.password,
          });

      setAuth(res.user, res.accessToken);
      pushToast({
        title: isRegister ? `Welcome, ${res.user.fullName}!` : `Welcome back, ${res.user.fullName}!`,
        subtitle: res.user.role === 'ADMIN' ? 'Signed in as Admin' : 'Signed in to Bunzo',
        accent: 'green',
      });
      navigate(res.user.role === 'ADMIN' && from === '/account' ? '/account' : from, {
        replace: true,
      });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#1A110E] text-[#FFF7EB] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#F47B35]/18 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-0 w-[440px] h-[440px] rounded-full bg-[#7DA76C]/14 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-5xl space-y-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6D6C3] hover:text-[#F47B35] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bunzo
        </Link>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-[34px] overflow-hidden shadow-[0_32px_70px_-18px_rgba(0,0,0,0.65)] border border-white/15 bg-[#FFF4DC]">
        {/* Left Brand Showcase */}
        <div className="lg:col-span-5 bg-[#33251F] text-[#FFF7EB] p-8 sm:p-10 flex flex-col justify-between gap-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -right-16 w-60 h-60 rounded-full bg-[#F47B35]/20 blur-3xl pointer-events-none"
          />

          <div className="space-y-4 relative z-10">
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              {isRegister ? 'Join the Bunzo Table.' : 'Welcome Back, Foodie.'}
            </h1>
            <p className="text-sm text-[#E6D6C3] leading-relaxed">
              Save your favorite burgers &amp; pantry staples, manage delivery addresses, and
              track orders across both Restaurant and Grocery Shop.
            </p>
          </div>

          <motion.img
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={HERO_MEDIA.mascotLogo}
            alt="Chef Bunzo mascot"
            className="h-44 w-auto object-contain mx-auto relative z-10 drop-shadow-[0_14px_20px_rgba(0,0,0,0.3)]"
          />

          {!isRegister && (
            <div className="relative z-10 bg-white/8 border border-white/12 rounded-2xl p-3.5 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F47B35]">
                Quick Demo Accounts
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setValue('email', 'maya@bunzo.kitchen');
                    setValue('password', 'BunzoGuest123!');
                  }}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FFF7EB] text-[#33251F] hover:bg-[#F8EBD7] cursor-pointer"
                >
                  Fill Customer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setValue('email', 'admin@bunzo.kitchen');
                    setValue('password', 'BunzoAdmin123!');
                  }}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#F47B35] text-white hover:bg-[#E06620] cursor-pointer"
                >
                  Fill Admin
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-2 bg-[#F8EBD7] p-1 rounded-full w-fit mb-7 border border-[#E5D3B8]">
            <Link
              to="/login"
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                !isRegister ? 'bg-[#33251F] text-[#FFF7EB]' : 'text-[#5C4A3F] hover:text-[#33251F]'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                isRegister ? 'bg-[#33251F] text-[#FFF7EB]' : 'text-[#5C4A3F] hover:text-[#33251F]'
              }`}
            >
              Create Account
            </Link>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {isRegister && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Full Name
                  </label>
                  <input
                    {...register('fullName')}
                    placeholder="Maya Patel"
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#D94C36] mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Phone (Optional)
                  </label>
                  <input
                    {...register('phone')}
                    placeholder="+1 555 286 9104"
                    className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="you@example.com"
                className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
              />
              {errors.email && (
                <p className="text-xs text-[#D94C36] mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimum 6 characters"
                  className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] pl-4 pr-11 text-sm text-[#33251F] focus:outline-none focus:border-[#F47B35]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#806D61] hover:text-[#33251F] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-[#D94C36] mt-1">{errors.password.message}</p>
              )}
            </div>

            {serverError && (
              <div className="rounded-2xl bg-[#D94C36]/12 border border-[#D94C36]/30 px-4 py-3 text-sm text-[#A92D1A]">
                {serverError}
              </div>
            )}

            <Button type="submit" variant="dark" size="lg" fullWidth disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#F47B35]" />
                  {isRegister ? 'Creating Account...' : 'Signing In...'}
                </>
              ) : isRegister ? (
                <>
                  <UserPlus className="w-4 h-4 text-[#F47B35]" />
                  Create My Account
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 text-[#F47B35]" />
                  Sign In to Bunzo
                </>
              )}
            </Button>
          </form>
        </div>
        </div>
      </div>
    </section>
  );
}
