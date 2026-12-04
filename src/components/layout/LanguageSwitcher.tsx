import { cn } from '@/lib/cn';
import { useLanguageStore } from '@/stores/useLanguageStore';
import type { Language } from '@/types';

const LANGUAGES: Language[] = ['id', 'en'];

interface LanguageSwitcherProps {
  /** `light` = untuk latar gelap/transparan, `dark` = untuk latar putih. */
  tone?: 'light' | 'dark';
  className?: string;
}

export function LanguageSwitcher({ tone = 'dark', className }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguageStore();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        'flex items-center gap-0.5 rounded-full p-1 transition-colors',
        tone === 'light' ? 'bg-white/10 ring-1 ring-white/25 backdrop-blur-md' : 'bg-slate-100 ring-1 ring-slate-200/80',
        className,
      )}
    >
      {LANGUAGES.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={cn(
              'h-7 min-w-[2.25rem] rounded-full px-2.5 text-[11px] font-bold tracking-wide transition-all',
              active
                ? tone === 'light'
                  ? 'bg-white text-artha-navy shadow-sm'
                  : 'bg-artha-navy text-white shadow-sm'
                : tone === 'light'
                  ? 'text-white/75 hover:text-white'
                  : 'text-slate-500 hover:text-artha-navy',
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
