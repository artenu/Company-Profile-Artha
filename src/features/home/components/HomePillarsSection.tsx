import { useNavigate } from 'react-router-dom';
import { Container, Reveal, SectionHeading } from '@/components/ui';
import { PillarCard } from '@/features/about';
import { COMPANIES, PILLAR_ORDER } from '@/constants/companies';
import { PAGE_PATHS, SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';

export function HomePillarsSection() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section
      id="home-subsidiaries"
      aria-labelledby="home-pillars-title"
      className="relative isolate overflow-hidden bg-artha-navy-950 py-20 sm:py-28"
    >
      <div className="bg-grid-light mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute -right-48 top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-artha-blue/20 blur-3xl" aria-hidden="true" />

      <Container>
        <Reveal>
          <SectionHeading id="home-pillars-title" tone="light" eyebrow={t('nav_subsidiaries')} title={t('about_title')} />
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLAR_ORDER.map((key, index) => (
            <Reveal key={key} delay={index * 90}>
              <PillarCard
                company={COMPANIES[key]}
                index={index + 1}
                onSelect={(company) => navigate(`${PAGE_PATHS.aboutArtha}?company=${company.key}#${SECTION_IDS.aboutPillars}`)}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
