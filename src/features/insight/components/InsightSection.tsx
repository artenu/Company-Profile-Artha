import { Container, PageHero, Reveal } from '@/components/ui';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { INSIGHT_ARTICLES } from '../constants';
import { InsightCard } from './InsightCard';

export function InsightSection() {
  const { t } = useTranslation();
  const [featured, ...rest] = INSIGHT_ARTICLES;

  return (
    <section id={SECTION_IDS.insight} aria-labelledby="insight-title" className="bg-slate-50 pb-24">
      <PageHero titleId="insight-title" eyebrow={t('insight_eyebrow')} title={t('insight_title')} overlap />

      <Container className="relative z-10 -mt-24 space-y-6">
        {featured && (
          <Reveal>
            <InsightCard article={featured} variant="featured" />
          </Reveal>
        )}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, index) => (
            <Reveal key={article.title} delay={(index % 3) * 100} className="h-full">
              <InsightCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
