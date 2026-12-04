import { FOUNDED_YEAR, PILLAR_ORDER } from '@/constants/companies';
import { cn } from '@/lib/cn';
import { useTranslation, type TranslationKey } from '@/lib/i18n';

const HIGHLIGHTS: { value: string; labelKey: TranslationKey }[] = [
  { value: String(FOUNDED_YEAR), labelKey: 'facts_founded' },
  { value: String(PILLAR_ORDER.length), labelKey: 'facts_pillars' },
];

interface GroupHighlightsProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/** Ringkasan angka kunci perusahaan (tahun berdiri, jumlah pilar). */
export function GroupHighlights({ tone = 'dark', className }: GroupHighlightsProps) {
  const { t } = useTranslation();

  return (
    <dl
      className={cn(
        'grid grid-cols-2 divide-x',
        tone === 'dark' ? 'divide-slate-200' : 'divide-white/15',
        className,
      )}
    >
      {HIGHLIGHTS.map((item) => (
        <div key={item.labelKey} className="flex flex-col-reverse gap-1 px-4 first:pl-0 last:pr-0 sm:px-6">
          <dt className={cn('text-xs font-semibold sm:text-sm', tone === 'dark' ? 'text-slate-500' : 'text-white/60')}>
            {t(item.labelKey)}
          </dt>
          <dd
            className={cn(
              'text-3xl font-extrabold tabular-nums tracking-tight sm:text-4xl',
              tone === 'dark' ? 'text-gradient' : 'text-white',
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
