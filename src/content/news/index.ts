/**
 * Artikel Insight, dikelola di CMS (artha-cms). `npm run news:pull` (scripts/news-pull.mjs)
 * mengunduh artikel yang sudah dipublikasikan ke articles.json; file itu tidak di-commit.
 * Bentuknya sama dengan `GET /api/articles` di CMS (src/articles/article.schema.ts di artha-cms).
 */
import type { Language } from '@/types';

export { formatNewsDate } from './formatDate';

/** Satu blok isi artikel. Paragraf berupa string; *bintang* = huruf miring. */
export type NewsBlock =
  | string
  | { heading: string }
  | { subheading: string }
  | { quote: string }
  | { callout: { heading: string; text: string } }
  | { list: { lead: string; text: string }[] }
  | { actions: { label: string; to: string }[] };

export interface NewsText {
  title: string;
  category: string;
  /** 1–2 kalimat: teks kartu dan subjudul halaman artikel. */
  excerpt: string;
  body: NewsBlock[];
}

export interface NewsArticle {
  slug: string;
  /** YYYY-MM-DD, atau '' bila belum ada tanggal. */
  date: string;
  featured: boolean;
  cover: { src: string; width: number; height: number };
  en: NewsText;
  id: NewsText;
}

/** Satu artikel dalam bahasa aktif, siap ditampilkan. */
export interface Insight extends NewsText {
  slug: string;
  date: string;
  featured: boolean;
  cover: NewsArticle['cover'];
}

// Glob, bukan import biasa: sebelum `npm run news:pull` file ini belum ada, dan `npm run dev`
// tetap jalan (tanpa artikel). `npm run build` berhenti bila file ini tidak ada (vite.config.ts).
const files = import.meta.glob<NewsArticle[]>('./articles.json', { eager: true, import: 'default' });

/** Urutan dari CMS: terbaru dulu. */
export const NEWS: NewsArticle[] = files['./articles.json'] ?? [];

if (import.meta.env.DEV && NEWS.length === 0) {
  console.warn('Belum ada artikel Insight: jalankan `npm run news:pull` (CMS harus menyala).');
}

export function localize(article: NewsArticle, lang: Language): Insight {
  const { slug, date, featured, cover } = article;
  return { slug, date, featured, cover, ...article[lang] };
}
