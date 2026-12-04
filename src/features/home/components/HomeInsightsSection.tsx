import { Link } from 'react-router-dom';
import { PAGE_PATHS } from '@/constants/navigation';
import { ArrowRightIcon, buttonClasses, Container, Reveal, SectionHeading } from '@/components/ui';
import { INSIGHT_ARTICLES, InsightCard } from '@/features/insight';
import { useTranslation } from '@/lib/i18n';
import { HOME_INSIGHTS_COPY } from '../constants';

export function HomeInsightsSection() {
  const { t, pick } = useTranslation();
  const articles = INSIGHT_ARTICLES.filter((article) => article.slug).slice(0, 3);

  return (
    <section id="home-insight" aria-labelledby="home-insights-heading" className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            id="home-insights-heading"
            align="left"
            eyebrow={t('nav_insight')}
            title={t('insight_title')}
            subtitle={pick(HOME_INSIGHTS_COPY.subtitle)}
            action={
              <Link to={PAGE_PATHS.insight} className={buttonClasses({ variant: 'secondary' })}>
                {pick(HOME_INSIGHTS_COPY.viewAll)}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.title} delay={index * 100} className="h-full">
              <InsightCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
