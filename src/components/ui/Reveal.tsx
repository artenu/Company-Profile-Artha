import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '@/hooks';
import { cn } from '@/lib/cn';

interface RevealProps {
  children: ReactNode;
  /** Jeda animasi dalam milidetik (untuk efek berurutan). */
  delay?: number;
  as?: ElementType;
  className?: string;
}

/** Bungkus konten agar muncul halus saat masuk viewport. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      className={cn('reveal', inView && 'is-visible', className)}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
