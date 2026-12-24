import { Container, PageHero, Reveal } from '@/components/ui';
import { SECTION_IDS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { useInsights } from '../hooks/useInsights';
import { InsightCard } from './InsightCard';

export function InsightSection() {
  const { t } = useTranslation();
  const articles = useInsights();
  // Artikel "featured" dari CMS tampil besar di atas; tanpa itu, artikel terbaru.
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const rest = articles.filter((article) => article !== featured);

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
            <Reveal key={article.slug} delay={(index % 3) * 100} className="h-full">
              <InsightCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
