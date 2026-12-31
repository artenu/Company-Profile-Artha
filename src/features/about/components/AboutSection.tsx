import { Container, Reveal, SectionHeading } from '@/components/ui';
import { COMPANIES, PILLAR_ORDER } from '@/constants/companies';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { PillarCard } from './PillarCard';

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id={SECTION_IDS.aboutPillars} aria-labelledby="about-pillars-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading id="about-pillars-title" eyebrow={t('nav_subsidiaries')} title={t('about_title')} />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLAR_ORDER.map((key, index) => (
            <Reveal key={key} delay={index * 90}>
              <PillarCard company={COMPANIES[key]} index={index + 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
