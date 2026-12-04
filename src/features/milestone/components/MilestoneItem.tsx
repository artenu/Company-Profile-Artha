import { Reveal } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useTranslation } from '@/lib/i18n';
import type { MilestoneData } from '../constants';

interface MilestoneItemProps {
  milestone: MilestoneData;
  /** true = gambar di kanan & teks rata kanan (selang-seling). */
  reversed?: boolean;
}

export function MilestoneItem({ milestone, reversed = false }: MilestoneItemProps) {
  const { pick } = useTranslation();

  return (
    <li className="relative grid items-center gap-8 pl-10 md:grid-cols-2 md:gap-20 md:pl-0">
      {/* Titik pada garis timeline */}
      <span
        className="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-artha-navy/15 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-artha-navy" />
      </span>

      <Reveal className={cn(reversed && 'md:order-2')}>
        <div className="group relative overflow-hidden rounded-3xl shadow-card ring-1 ring-slate-900/5">
          <img
            src={milestone.image}
            alt={milestone.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-artha-navy-950/40 to-transparent" aria-hidden="true" />
        </div>
      </Reveal>

      <Reveal delay={120} className={cn(reversed && 'md:order-1 md:text-right')}>
        <p className="inline-flex rounded-full bg-artha-mist px-3 py-1 text-xs font-bold tabular-nums tracking-[0.15em] text-artha-blue">{milestone.year}</p>
        <h3 className="mt-3 text-balance text-xl font-extrabold leading-snug tracking-tight text-artha-navy sm:text-2xl">
          {pick(milestone.title)}
        </h3>
        <p className={cn('mt-3 max-w-md text-pretty text-[15px] leading-7 text-slate-600', reversed && 'md:ml-auto')}>
          {pick(milestone.description)}
        </p>
      </Reveal>
    </li>
  );
}
