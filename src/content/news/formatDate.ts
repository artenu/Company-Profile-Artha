import type { Language } from '@/types';

const LOCALES: Record<Language, string> = { id: 'id-ID', en: 'en-US' };

/**
 * "2026-12-04" → "4 Desember 2026" / "December 4, 2026". Tanggal dihitung di UTC agar tidak
 * bergeser sehari karena zona waktu pembaca. '' (belum ada tanggal) → ''.
 */
export function formatNewsDate(date: string, lang: Language): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return '';
  const [, year, month, day] = match.map(Number);
  return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, day)),
  );
}
