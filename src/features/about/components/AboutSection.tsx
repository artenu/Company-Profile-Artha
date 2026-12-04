import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Reveal, SectionHeading } from '@/components/ui';
import { COMPANIES, PILLAR_ORDER } from '@/constants/companies';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import type { CompanyProfile } from '@/types';
import { CompanyDetail } from './CompanyDetail';
import { PillarCard } from './PillarCard';

export function AboutSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedKey = PILLAR_ORDER.find((key) => key === searchParams.get('company'));
  const selected = selectedKey ? COMPANIES[selectedKey] : null;

  const scrollToSection = () => sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const openDetail = (company: CompanyProfile) => {
    setSearchParams({ company: company.key }, { preventScrollReset: true });
    scrollToSection();
  };

  const closeDetail = () => {
    setSearchParams({}, { preventScrollReset: true });
    scrollToSection();
  };

  return (
    <section ref={sectionRef} id={SECTION_IDS.aboutPillars} aria-labelledby="about-pillars-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading id="about-pillars-title" eyebrow={t('nav_subsidiaries')} title={t('about_title')} />
        </Reveal>

        <div className="mt-14">
          {selected ? (
            <CompanyDetail key={selected.key} company={selected} onBack={closeDetail} onSelect={openDetail} />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PILLAR_ORDER.map((key, index) => (
                <Reveal key={key} delay={index * 90}>
                  <PillarCard company={COMPANIES[key]} index={index + 1} onSelect={openDetail} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
