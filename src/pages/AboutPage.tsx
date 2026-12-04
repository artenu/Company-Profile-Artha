import { AboutOverview, AboutSection } from '@/features/about';
import { CorporateStructureSection } from '@/features/group-holding';
import { MilestoneSection } from '@/features/milestone';

export function AboutPage() {
  return (
    <>
      <AboutOverview />
      <AboutSection />
      <MilestoneSection />
      <CorporateStructureSection />
    </>
  );
}
