import { COMPANIES } from '@/constants/companies';
import { SECTION_IDS } from '@/constants/navigation';
import { Container, PageHero, Reveal } from '@/components/ui';
import { useTranslation } from '@/lib/i18n';
import { ABOUT_OVERVIEW } from '../constants';
import { GroupHighlights } from './GroupHighlights';

export function AboutOverview() {
  const { pick } = useTranslation();

  return (
    <section id={SECTION_IDS.aboutArtha} aria-labelledby="about-overview-title">
      <PageHero
        titleId="about-overview-title"
        eyebrow={ABOUT_OVERVIEW.eyebrow}
        title={pick(ABOUT_OVERVIEW.title)}
        description={pick(ABOUT_OVERVIEW.lead)}
        image={COMPANIES.artha.banner}
        overlap
      />

      <Container className="relative z-10 -mt-24 sm:-mt-28">
        <Reveal className="grid overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-slate-900/5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 bg-artha-mist p-8 sm:p-10 lg:col-span-4">
            <img src={COMPANIES.artha.logo} alt="Artha Company" className="h-10 w-auto self-start" />
            <GroupHighlights className="lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:[&>div]:px-0 lg:[&>div]:py-5 lg:[&>div:first-child]:pt-0 lg:[&>div:last-child]:pb-0" />
          </div>
          <div className="space-y-6 p-8 text-pretty text-base leading-8 text-slate-600 sm:p-10 sm:text-[17px] lg:col-span-8 lg:p-12">
            {pick(ABOUT_OVERVIEW.details).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
