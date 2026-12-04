import { useParams } from 'react-router-dom';
import { INSIGHT_ARTICLES, InsightArticle } from '@/features/insight';
import { PAGE_PATHS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { NotFoundPage } from './NotFoundPage';

export function InsightArticlePage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const article = INSIGHT_ARTICLES.find((item) => item.slug === slug);

  if (!article?.introduction) {
    return <NotFoundPage title={t('insight_not_found')} backTo={PAGE_PATHS.insight} backLabel={t('insight_back_to_list')} />;
  }

  return <InsightArticle key={article.slug} article={article} />;
}
