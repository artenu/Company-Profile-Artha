import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Eyebrow } from './Eyebrow';

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  id?: string;
  className?: string;
  /** Elemen tambahan di sisi kanan (mis. tombol "lihat semua"), untuk align left. */
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  id,
  className,
  action,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={cn('flex flex-col gap-6', !centered && Boolean(action) && 'sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className={cn(centered && 'mx-auto max-w-3xl text-center')}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          id={id}
          className={cn(
            'text-balance text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]',
            Boolean(eyebrow) && 'mt-4',
            tone === 'dark' ? 'text-artha-navy' : 'text-white',
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              'mt-4 max-w-2xl text-pretty text-base leading-7',
              centered && 'mx-auto',
              tone === 'dark' ? 'text-slate-600' : 'text-white/75',
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
