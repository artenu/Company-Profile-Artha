import { HeroSlider, HomeInsightsSection, HomeIntroSection, HomePillarsSection } from '@/features/home';

export function HomePage() {
  return (
    <>
      <HeroSlider />
      <HomeIntroSection />
      <HomePillarsSection />
      <HomeInsightsSection />
    </>
  );
}
