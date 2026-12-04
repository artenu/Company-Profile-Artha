import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface EyebrowProps {
  children: ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}

/** Label kecil di atas judul section, dengan garis aksen. */
export function Eyebrow({ children, tone = 'dark', className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] sm:text-xs',
        tone === 'dark' ? 'text-artha-blue' : 'text-artha-sky',
        className,
      )}
    >
      <span className={cn('h-px w-8 shrink-0', tone === 'dark' ? 'bg-artha-blue/60' : 'bg-artha-sky/70')} aria-hidden="true" />
      {children}
    </p>
  );
}
