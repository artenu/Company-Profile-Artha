import { Link } from 'react-router-dom';
import { PAGE_PATHS } from '@/constants/navigation';
import { ArrowRightIcon } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useTranslation } from '@/lib/i18n';
import { formatNewsDate, type Insight } from '@/content/news';

interface InsightCardProps {
  article: Insight;
  /** `featured` = kartu lebar dengan gambar di samping (dipakai untuk artikel utama). */
  variant?: 'default' | 'featured';
}

export function InsightCard({ article, variant = 'default' }: InsightCardProps) {
  const { t, lang } = useTranslation();
  const date = formatNewsDate(article.date, lang);
  const articlePath = `${PAGE_PATHS.insight}/${article.slug}`;
  const featured = variant === 'featured';

  return (
    <article
      className={cn(
        'group relative flex h-full overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-slate-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-card',
        featured ? 'flex-col lg:flex-row' : 'flex-col',
      )}
    >
      <div className={cn('relative overflow-hidden bg-slate-100', featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[26rem] lg:w-[55%]' : 'aspect-[16/10]')}>
        <img
          src={article.cover.src}
          alt=""
          width={article.cover.width}
          height={article.cover.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-105 object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      <div className={cn('flex flex-1 flex-col', featured ? 'p-7 sm:p-10 lg:justify-center' : 'p-6 sm:p-7')}>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-artha-blue">{article.category}</p>
        {date && (
          <time dateTime={article.date} className="mt-1.5 block text-xs font-medium text-slate-500">
            {date}
          </time>
        )}
        <h3
          className={cn(
            'mt-3 text-balance font-extrabold leading-snug tracking-tight text-artha-navy',
            featured ? 'text-2xl sm:text-[1.75rem] sm:leading-tight' : 'line-clamp-3 text-lg',
          )}
        >
          <Link to={articlePath} className="after:absolute after:inset-0 focus-visible:underline">
            {article.title}
          </Link>
        </h3>
        <p className={cn('mt-3 text-sm leading-6 text-slate-600', !featured && 'line-clamp-2')}>{article.excerpt}</p>

        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[13px] font-bold text-artha-navy">
          {t('insight_read_more')}
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
