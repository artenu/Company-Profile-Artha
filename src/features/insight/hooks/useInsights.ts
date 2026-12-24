import { useMemo } from 'react';
import { localize, NEWS, type Insight } from '@/content/news';
import { useTranslation } from '@/lib/i18n';

/** Semua artikel Insight dalam bahasa aktif, urutan dari CMS (terbaru dulu). */
export function useInsights(): Insight[] {
  const { lang } = useTranslation();
  return useMemo(() => NEWS.map((article) => localize(article, lang)), [lang]);
}
