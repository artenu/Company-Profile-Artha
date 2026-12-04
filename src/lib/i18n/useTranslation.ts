import { useCallback } from 'react';
import { useLanguageStore } from '@/stores/useLanguageStore';
import type { Localized } from '@/types';
import { translations, type TranslationKey } from './translations';

/**
 * Hook i18n.
 * - `t(key, vars?)`  : ambil teks UI dari kamus, mendukung placeholder `{nama}`.
 * - `pick(value)`    : ambil versi bahasa aktif dari data `Localized<T>`.
 * - `tError(message)`: terjemahkan pesan error validasi (message schema Yup berupa TranslationKey).
 */
export function useTranslation() {
  const lang = useLanguageStore((state) => state.lang);

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string>) => {
      const text = translations[lang][key] ?? key;
      return vars ? text.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? `{${name}}`) : text;
    },
    [lang],
  );

  const pick = useCallback(<T,>(value: Localized<T>): T => value[lang], [lang]);

  const tError = useCallback(
    (message?: string) => (message ? t(message as TranslationKey) : undefined),
    [t],
  );

  return { lang, t, pick, tError };
}
