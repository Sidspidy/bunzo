import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'orange' | 'green' | 'red' | 'cream' | 'dark' | 'white';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const badgeStyles: Record<BadgeVariant, string> = {
  orange: 'bg-[#F47B35]/14 text-[#C65214] border border-[#F47B35]/20',
  green: 'bg-[#7DA76C]/16 text-[#416534] border border-[#7DA76C]/25',
  red: 'bg-[#D94C36]/14 text-[#A92D1A] border border-[#D94C36]/20',
  cream: 'bg-[#F8EBD7] text-[#5C4A3F] border border-[#E5D3B8]',
  dark: 'bg-[#33251F] text-[#FFF7EB]',
  white: 'bg-white/92 text-[#33251F] shadow-warm-sm backdrop-blur-sm',
};

export function Badge({ className, variant = 'orange', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        badgeStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
