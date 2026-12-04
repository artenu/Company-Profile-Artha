import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const VARIANTS = {
  primary: 'bg-artha-navy text-white shadow-soft hover:bg-artha-navy-900 hover:shadow-card',
  secondary: 'border border-slate-200 bg-white text-artha-navy shadow-sm hover:border-artha-navy/30 hover:bg-artha-mist',
  outline: 'border border-artha-navy/25 text-artha-navy hover:border-artha-navy hover:bg-artha-navy hover:text-white',
  light: 'bg-white text-artha-navy shadow-soft hover:bg-artha-mist',
  glass: 'border border-white/30 bg-white/10 text-white backdrop-blur-md hover:border-white/60 hover:bg-white/20',
  ghost: 'text-artha-navy hover:bg-artha-mist',
} as const;

const SIZES = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-[13px]',
  lg: 'h-12 px-7 text-sm',
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

/** Kelas tombol — dipakai juga untuk `<Link>` / `<a>` agar tampilannya seragam. */
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    'group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold tracking-tight transition-all duration-300 disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}
