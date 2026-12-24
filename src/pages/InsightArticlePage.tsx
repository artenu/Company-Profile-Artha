import { useParams } from 'react-router-dom';
import { InsightArticle, useInsights } from '@/features/insight';
import { PAGE_PATHS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';
import { NotFoundPage } from './NotFoundPage';

export function InsightArticlePage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const article = useInsights().find((item) => item.slug === slug);

  if (!article) {
    return <NotFoundPage title={t('insight_not_found')} backTo={PAGE_PATHS.insight} backLabel={t('insight_back_to_list')} />;
  }

  return <InsightArticle key={article.slug} article={article} />;
}
