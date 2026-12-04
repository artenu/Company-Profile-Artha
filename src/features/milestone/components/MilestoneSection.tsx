import { Container, Reveal, SectionHeading } from '@/components/ui';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { MILESTONES } from '../constants';
import { MilestoneItem } from './MilestoneItem';

export function MilestoneSection() {
  const { t } = useTranslation();

  return (
    <section id={SECTION_IDS.milestone} aria-labelledby="milestone-title" className="scroll-mt-20 bg-slate-50 py-20 sm:py-28">
      <Container size="lg">
        <Reveal>
          <SectionHeading id="milestone-title" eyebrow={t('milestone_eyebrow')} title={t('milestone_title')} />
        </Reveal>

        <div className="relative mt-16 sm:mt-20">
          {/* Garis timeline: kiri pada mobile, tengah pada desktop */}
          <div
            className="absolute bottom-0 left-[11px] top-0 w-px bg-gradient-to-b from-artha-navy/0 via-artha-navy/25 to-artha-navy/0 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-16 md:space-y-24">
            {MILESTONES.map((milestone, index) => (
              // Selang-seling: genap = gambar kiri, ganjil = gambar kanan
              <MilestoneItem key={milestone.year} milestone={milestone} reversed={index % 2 === 1} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
