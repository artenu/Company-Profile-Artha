import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowUpRightIcon, buttonClasses, Container, GlobeIcon, PageHero } from '@/components/ui';
import { COMPANIES, PILLAR_ORDER } from '@/constants/companies';
import { COMPANY_TABS, PAGE_PATHS, SECTION_IDS } from '@/constants/navigation';
import { cn } from '@/lib/cn';
import { useTranslation } from '@/lib/i18n';

export function SubsidiariesSection() {
  const { t, pick } = useTranslation();
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('company');
  const selectedKey = PILLAR_ORDER.find((key) => key === requested) ?? 'artha';
  const company = COMPANIES[selectedKey];

  return (
    <section id={SECTION_IDS.subsidiaries} aria-labelledby="subsidiaries-title" className="bg-slate-50 pb-24">
      <PageHero size="lg" titleId="subsidiaries-title" eyebrow="Artha Company" title={t('nav_subsidiaries')} image={company.banner} overlap>
        <nav aria-label={t('nav_subsidiaries')} className="grid w-full grid-cols-4 gap-1 rounded-full bg-white/10 p-1.5 ring-1 ring-white/20 backdrop-blur-md sm:inline-flex sm:w-auto">
          {COMPANY_TABS.map(({ company: tab, href }) => {
            const active = tab.key === selectedKey;
            return (
              <Link
                key={tab.key}
                to={href}
                preventScrollReset
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-full px-2 py-2.5 text-center text-[13px] font-bold transition-all sm:px-5',
                  active ? 'bg-white text-artha-navy shadow-soft' : 'text-white/80 hover:bg-white/10 hover:text-white',
                )}
              >
                {tab.shortName}
              </Link>
            );
          })}
        </nav>
      </PageHero>

      <Container size="lg" className="relative z-10 -mt-24">
        <article key={company.key} className="grid animate-fade-up overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-slate-900/5 lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-8 lg:p-14">
            <span className="inline-flex rounded-full bg-artha-mist px-3.5 py-1.5 text-xs font-bold text-artha-navy">{company.service}</span>
            <h2 className="mt-5 text-balance text-2xl font-extrabold leading-tight tracking-tight text-artha-navy sm:text-3xl">
              {company.name}
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-base leading-8 text-slate-600 sm:text-[17px]">
              {pick(company.paragraphs).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="flex flex-col gap-8 border-t border-slate-100 bg-slate-50/70 p-7 sm:p-10 lg:col-span-4 lg:border-l lg:border-t-0">
            <div className="flex h-32 items-center justify-center rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <img src={company.logo} alt={`${company.shortName} logo`} className="max-h-16 max-w-full object-contain" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">{company.shortName}</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-artha-navy">{company.category}</p>
            </div>
            <div className="mt-auto flex flex-col gap-3">
              {company.website && (
                <a
                  href={company.website.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition hover:ring-artha-navy/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-artha-navy text-white">
                    <GlobeIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-slate-500">{t('visit_website')}</span>
                    <span className="block truncate text-sm font-bold text-artha-navy">{company.website.label}</span>
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-artha-navy" />
                </a>
              )}
              <Link to={PAGE_PATHS.home} className={buttonClasses({ variant: 'secondary', className: 'w-full' })}>
                <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
                {t('nav_home')}
              </Link>
            </div>
          </aside>
        </article>
      </Container>
    </section>
  );
}
