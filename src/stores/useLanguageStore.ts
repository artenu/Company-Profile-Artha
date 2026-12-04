import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from '@/types';

interface LanguageState {
  lang: Language;
  setLang: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: 'en',
      setLang: (lang) => {
        document.documentElement.lang = lang;
        set({ lang });
      },
    }),
    {
      name: 'artha-lang',
      // Default English. Naikkan versi untuk me-reset pilihan bahasa yang tersimpan di browser pengunjung.
      version: 2,
      migrate: () => ({ lang: 'en' as Language }),
      onRehydrateStorage: () => (state) => {
        if (state) document.documentElement.lang = state.lang;
      },
    },
  ),
);
