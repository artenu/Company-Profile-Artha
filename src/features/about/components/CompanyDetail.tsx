import { ArrowLeftIcon, ArrowUpRightIcon, buttonClasses, Button, ChevronRightIcon } from '@/components/ui';
import { COMPANIES, PILLAR_ORDER } from '@/constants/companies';
import { cn } from '@/lib/cn';
import { useTranslation } from '@/lib/i18n';
import type { CompanyProfile } from '@/types';

interface CompanyDetailProps {
  company: CompanyProfile;
  onBack: () => void;
  onSelect: (company: CompanyProfile) => void;
}

export function CompanyDetail({ company, onBack, onSelect }: CompanyDetailProps) {
  const { t, pick } = useTranslation();

  return (
    <div className="animate-fade-up overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-200/70">
      {/* Banner */}
      <div className="relative isolate h-64 overflow-hidden bg-artha-navy-950 sm:h-80">
        <img src={company.banner} alt="" className="absolute inset-0 -z-10 h-full w-full scale-105 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-artha-navy-950/95 via-artha-navy-950/70 to-artha-navy-950/20" />
        <div className="flex h-full flex-col justify-between p-7 text-white sm:p-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/60">
            <span>{t('nav_about')}</span>
            <ChevronRightIcon className="h-3 w-3" />
            <button type="button" onClick={onBack} className="transition hover:text-white">
              {t('nav_about_artha')}
            </button>
            <ChevronRightIcon className="h-3 w-3" />
            <span className="text-white" aria-current="page">
              {company.shortName}
            </span>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-artha-sky">{company.category}</p>
            <h3 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{company.shortName}</h3>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Profil */}
        <div className="p-7 sm:p-10 lg:col-span-8 lg:p-12">
          <div className="flex items-center gap-5 border-b border-slate-100 pb-8">
            <span className="flex h-16 w-28 shrink-0 items-center justify-center rounded-2xl bg-white p-3 ring-1 ring-slate-200">
              <img src={company.logo} alt={company.shortName} className="max-h-full max-w-full object-contain" />
            </span>
            <h4 className="text-lg font-extrabold leading-snug text-artha-navy sm:text-xl">{company.name}</h4>
          </div>
          <div className="space-y-5 pt-8 text-pretty text-base leading-8 text-slate-600 sm:text-[17px]">
            {pick(company.paragraphs).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {company.website && (
              <a href={company.website.url} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
                {t('visit_website')}
                <span className="font-medium text-white/60">({company.website.label})</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}
            <Button variant="secondary" onClick={onBack}>
              <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
              {t('back_to_pillars')}
            </Button>
          </div>
        </div>

        {/* Pindah ke pilar lain */}
        <aside className="border-t border-slate-100 bg-slate-50/70 p-7 sm:p-10 lg:col-span-4 lg:border-l lg:border-t-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">{t('about_title')}</p>
          <ul className="mt-5 space-y-2">
            {PILLAR_ORDER.map((key) => {
              const item = COMPANIES[key];
              const active = item.key === company.key;
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'group flex w-full items-center gap-4 rounded-2xl p-3 text-left transition',
                      active ? 'bg-white shadow-soft ring-1 ring-artha-navy/15' : 'hover:bg-white',
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <img src={item.logo} alt={item.shortName} className="h-5 w-auto object-contain" />
                      <span className="mt-2 block text-xs leading-snug text-slate-500">{item.service}</span>
                    </span>
                    <ChevronRightIcon
                      className={cn('h-4 w-4 shrink-0 transition', active ? 'text-artha-navy' : 'text-slate-300 group-hover:translate-x-0.5 group-hover:text-slate-500')}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
