import { Container, Reveal, SectionHeading } from '@/components/ui';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { PARENT_HOLDING, SUBSIDIARY_TREE } from '../constants';
import { OrgCard } from './OrgCard';
import { OwnershipConnector } from './OwnershipConnector';

export function CorporateStructureSection() {
  const { t } = useTranslation();

  return (
    <section
      id={SECTION_IDS.groupHolding}
      aria-labelledby="structure-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="bg-grid mask-radial absolute inset-0 -z-10" aria-hidden="true" />

      <Container size="md">
        <Reveal>
          <SectionHeading id="structure-title" eyebrow={t('struct_eyebrow')} title={t('struct_title')} />
        </Reveal>

        <Reveal delay={100} className="mt-14 flex flex-col items-center">
          {/* Induk usaha */}
          <OrgCard node={PARENT_HOLDING} variant="parent" />

          {/* Cabang dari induk ke tiga anak perusahaan */}
          <div className="relative h-8 w-full sm:h-10" aria-hidden="true">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-artha-navy/30" />
            <div className="absolute bottom-0 left-[16.6667%] right-[16.6667%] h-px bg-artha-navy/30" />
          </div>

          {/* Anak perusahaan langsung: tetap tiga kolom di semua ukuran layar */}
          <ul className="grid w-full grid-cols-3 gap-x-2 sm:gap-x-4 lg:gap-x-5">
            {SUBSIDIARY_TREE.map((branch) => (
              <li key={branch.name} className="flex min-w-0 flex-col items-center">
                <OwnershipConnector percentage={branch.ownership} />
                <OrgCard node={branch} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
