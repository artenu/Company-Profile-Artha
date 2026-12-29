import { ArrowUpRightIcon, buttonClasses, Container, Eyebrow, MailIcon, PageHero, Reveal } from '@/components/ui';
import { COMPANIES } from '@/constants/companies';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { OpeningsSection } from './OpeningsSection';

const CAREERS_EMAIL = 'admin@artha.co.id';
const CAREERS_MAILTO = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('Karier di Artha Company')}`;
const CAREER_FIELDS = {
  id: ['Logistik', 'Komoditas', 'Energi', 'Teknologi'],
  en: ['Logistics', 'Commodities', 'Energy', 'Technology'],
};

export function CareersSection() {
  const { t, pick } = useTranslation();

  return (
    <section id={SECTION_IDS.careers} aria-labelledby="careers-title" className="bg-slate-50 pb-24">
      <PageHero
        size="lg"
        titleId="careers-title"
        eyebrow={t('careers_eyebrow')}
        title={t('careers_title')}
        description={t('careers_subtitle')}
        image={COMPANIES.artha.banner}
        overlap
      />

      <Container size="lg" className="relative z-10 -mt-24">
        <Reveal className="grid overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-slate-900/5 lg:grid-cols-12">
          <div className="p-8 sm:p-10 lg:col-span-7 lg:p-14">
            <Eyebrow>{t('careers_contact_eyebrow')}</Eyebrow>
            <h2 className="mt-5 max-w-md text-balance text-2xl font-extrabold leading-tight tracking-tight text-artha-navy sm:text-[2rem]">
              {t('careers_contact_title')}
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-base leading-8 text-slate-600">{t('careers_contact_description')}</p>
            <ul className="mt-9 grid max-w-md grid-cols-2 gap-3" aria-label={t('careers_fields_label')}>
              {pick(CAREER_FIELDS).map((field, index) => (
                <li
                  key={field}
                  className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-bold text-artha-navy ring-1 ring-slate-200/80"
                >
                  <span className="text-[11px] font-bold tabular-nums text-artha-blue">{String(index + 1).padStart(2, '0')}</span>
                  {field}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative isolate flex flex-col justify-center overflow-hidden bg-artha-navy-950 p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div className="bg-grid-light absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
            <div className="absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full bg-artha-blue/35 blur-3xl" aria-hidden="true" />

            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20" aria-hidden="true">
              <MailIcon className="h-6 w-6 text-artha-sky" />
            </span>
            <p className="mt-8 text-sm font-semibold text-white/65">{t('careers_email_label')}</p>
            <a href={CAREERS_MAILTO} className="mt-2 break-all text-2xl font-extrabold tracking-tight transition hover:text-artha-sky sm:text-3xl">
              {CAREERS_EMAIL}
            </a>
            <a href={CAREERS_MAILTO} className={buttonClasses({ variant: 'light', size: 'lg', className: 'mt-9 w-fit' })}>
              {t('careers_email_action')}
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
            <p className="mt-5 text-xs leading-5 text-white/50">{t('careers_email_hint')}</p>
          </div>
        </Reveal>
      </Container>

      <OpeningsSection />
    </section>
  );
}
