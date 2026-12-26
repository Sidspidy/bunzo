import { cn } from '@/lib/utils';
import { Badge } from './Badge';

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowVariant?: 'orange' | 'green' | 'red' | 'cream' | 'white' | 'dark';
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'onOrange' | 'onLight' | 'onDark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowVariant = 'white',
  title,
  description,
  align = 'left',
  tone = 'onOrange',
  className,
}: SectionHeadingProps) {
  const titleColor = tone === 'onLight' ? 'text-[#33251F]' : 'text-[#FFF7EB]';
  const descColor =
    tone === 'onLight'
      ? 'text-[#806D61]'
      : tone === 'onDark'
        ? 'text-[#E6D6C3]'
        : 'text-[#FFF7EB]/90';

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center max-w-2xl mx-auto',
        className,
      )}
    >
      {eyebrow && (
        <Badge variant={eyebrowVariant} className="w-fit uppercase tracking-[0.12em] text-[11px]">
          {eyebrow}
        </Badge>
      )}
      <h2 className={cn('font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08]', titleColor)}>
        {title}
      </h2>
      {description && (
        <p className={cn('text-base sm:text-[17px] leading-relaxed max-w-xl', descColor)}>
          {description}
        </p>
      )}
    </div>
  );
}
