import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_PATHS } from '@/constants/navigation';
import { ArrowLeftIcon, buttonClasses, Container, Eyebrow, Reveal } from '@/components/ui';
import { formatNewsDate, type Insight } from '@/content/news';
import { useTranslation } from '@/lib/i18n';
import { useInsights } from '../hooks/useInsights';
import { ArticleBody } from './ArticleBody';
import { InsightCard } from './InsightCard';

/** Progress membaca artikel (0–1) berdasarkan posisi scroll halaman. */
function useReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}

interface InsightArticleProps {
  article: Insight;
}

export function InsightArticle({ article }: InsightArticleProps) {
  const { t, lang } = useTranslation();
  const date = formatNewsDate(article.date, lang);
  const progress = useReadingProgress();
  const related = useInsights()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <div className="fixed inset-x-0 top-20 z-40 h-[3px] bg-transparent" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-artha-navy via-artha-blue to-artha-sky"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <article className="bg-white pb-20 sm:pb-28">
        {/* Header artikel */}
        <header className="relative isolate overflow-hidden pb-12 pt-12 sm:pt-16">
          <div className="bg-grid mask-fade-b absolute inset-x-0 top-0 -z-10 h-[28rem]" aria-hidden="true" />
          <Container size="md" className="animate-fade-up">
            <Link
              to={PAGE_PATHS.insight}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-artha-navy"
            >
              <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              {t('insight_back_to_list')}
            </Link>
            <div className="mt-10">
              <Eyebrow>{article.category}</Eyebrow>
            </div>
            {date && (
              <p className="mt-4 text-sm font-medium text-slate-500">
                <time dateTime={article.date}>{t('insight_published', { date })}</time>
              </p>
            )}
            <h1 className="mt-5 max-w-4xl text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-artha-navy sm:text-4xl lg:text-[3.1rem]">
              {article.title}
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-slate-600">{article.excerpt}</p>
          </Container>
        </header>

        <Container size="lg" className="animate-fade-up [animation-delay:120ms]">
          <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-slate-900/5">
            <img
              src={article.cover.src}
              alt=""
              width={article.cover.width}
              height={article.cover.height}
              className="aspect-[2/1] w-full scale-[1.03] object-cover"
            />
          </div>
        </Container>

        {/* Isi artikel */}
        <Container size="sm" className="pt-14 sm:pt-20">
          <div className="article-prose">
            <ArticleBody blocks={article.body} />
          </div>

          <div className="mt-14 border-t border-slate-200 pt-8">
            <Link to={PAGE_PATHS.insight} className={buttonClasses({ variant: 'secondary' })}>
              <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
              {t('insight_back_all')}
            </Link>
          </div>
        </Container>
      </article>

      {/* Artikel lainnya */}
      {related.length > 0 && (
        <section aria-labelledby="related-insight-title" className="border-t border-slate-200/70 bg-slate-50 py-20 sm:py-24">
          <Container>
            <Eyebrow>{t('insight_eyebrow')}</Eyebrow>
            <h2 id="related-insight-title" className="mt-4 text-2xl font-extrabold tracking-tight text-artha-navy sm:text-3xl">
              {t('insight_title')}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 100} className="h-full">
                  <InsightCard article={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
