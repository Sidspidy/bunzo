import React from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'green' | 'dark' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FFF7EB] text-[#33251F] hover:bg-[#F8EBD7] shadow-warm-md hover:shadow-warm-lg border border-white/60 active:scale-[0.98]',
  secondary:
    'bg-[#F8EBD7] text-[#33251F] hover:bg-[#EFE0C7] border border-[#E5D3B8] active:scale-[0.98]',
  green:
    'bg-[#7DA76C] text-white hover:bg-[#5F884E] shadow-green-glow hover:shadow-warm-md active:scale-[0.98]',
  dark:
    'bg-[#33251F] text-[#FFF7EB] hover:bg-[#4A372E] shadow-warm-sm active:scale-[0.98]',
  outline:
    'bg-transparent text-[#FFF7EB] border-2 border-[#FFF7EB]/45 hover:border-[#FFF7EB] hover:bg-[#FFF7EB]/12 active:scale-[0.98]',
  ghost:
    'bg-transparent text-[#FFF7EB] hover:bg-[#FFF7EB]/15 active:scale-[0.98]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-6 text-sm gap-2',
  lg: 'h-13 px-7 text-base gap-2.5',
  icon: 'h-10 w-10 p-0',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF7EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F47B35] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
