import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const SIZES = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
} as const;

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: keyof typeof SIZES;
}

/** Pembungkus konten dengan lebar maksimum & padding horizontal yang konsisten. */
export function Container({ size = 'xl', className, ...props }: ContainerProps) {
  return <div className={cn('mx-auto w-full px-5 sm:px-8 lg:px-10', SIZES[size], className)} {...props} />;
}
