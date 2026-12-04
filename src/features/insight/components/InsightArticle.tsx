import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_PATHS } from '@/constants/navigation';
import { ArrowLeftIcon, buttonClasses, CheckIcon, Container, Eyebrow, Reveal } from '@/components/ui';
import { useTranslation } from '@/lib/i18n';
import { INSIGHT_ARTICLES, type InsightArticle as InsightArticleData } from '../constants';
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
  article: InsightArticleData;
}

export function InsightArticle({ article }: InsightArticleProps) {
  const { t } = useTranslation();
  const progress = useReadingProgress();
  const related = INSIGHT_ARTICLES.filter((item) => item.slug && item.slug !== article.slug).slice(0, 3);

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
            <h1 className="mt-5 max-w-4xl text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-artha-navy sm:text-4xl lg:text-[3.1rem]">
              {article.title}
            </h1>
            {article.subtitle && <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-slate-600">{article.subtitle}</p>}
          </Container>
        </header>

        <Container size="lg" className="animate-fade-up [animation-delay:120ms]">
          <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-slate-900/5">
            <img src={article.image} alt={article.alt} className="aspect-[2/1] w-full scale-[1.03] object-cover" />
          </div>
        </Container>

        {/* Isi artikel */}
        <Container size="sm" className="pt-14 sm:pt-20">
          {article.quote && (
            <blockquote className="relative rounded-3xl bg-artha-mist px-7 py-8 sm:px-10 sm:py-10">
              <span className="absolute -top-5 left-7 font-serif text-7xl leading-none text-artha-blue/40 sm:left-10" aria-hidden="true">
                “
              </span>
              <p className="text-balance text-xl font-semibold leading-relaxed tracking-tight text-artha-navy sm:text-2xl">{article.quote}</p>
            </blockquote>
          )}

          <div className="article-prose mt-12">
            {article.introduction?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

            {article.sections?.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet.title} className="flex gap-4">
                        <span className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-artha-navy text-white">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          <strong>{bullet.title}:</strong> {bullet.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.subsections?.map((subsection) => (
                  <div key={subsection.heading}>
                    <h3>{subsection.heading}</h3>
                    {subsection.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ))}
              </section>
            ))}
          </div>

          {article.callToAction && (
            <aside className="relative isolate mt-14 overflow-hidden rounded-3xl bg-artha-navy-950 p-8 text-white sm:p-10">
              <div className="bg-grid-light absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
              <div className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-artha-blue/30 blur-3xl" aria-hidden="true" />
              <h2 className="text-balance text-xl font-bold leading-snug sm:text-2xl">{article.callToAction.heading}</h2>
              <p className="mt-4 text-[16px] leading-8 text-white/75">{article.callToAction.text}</p>
            </aside>
          )}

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
                <Reveal key={item.title} delay={index * 100} className="h-full">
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
