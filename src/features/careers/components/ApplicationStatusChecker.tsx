import { useEffect, useState, type FormEvent } from 'react';
import { cn } from '@/lib/cn';
import { useTranslation } from '@/lib/i18n';
import { SAMPLE_REG_IDS } from '../constants';
import { useApplicationStatus } from '../hooks/useApplicationStatus';

interface ApplicationStatusCheckerProps {
  /** Query yang sedang dicek (dikontrol parent agar bisa di-set setelah submit lamaran). */
  query: string;
  onQueryChange: (query: string) => void;
}

export function ApplicationStatusChecker({ query, onQueryChange }: ApplicationStatusCheckerProps) {
  const { t, pick } = useTranslation();
  const [input, setInput] = useState(query);
  const { data: result, isFetching, isError } = useApplicationStatus(query);

  // Sinkronkan input bila query diubah dari luar (mis. setelah submit lamaran).
  useEffect(() => setInput(query), [query]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onQueryChange(input.trim());
  };

  const renderResult = () => {
    if (isFetching) return <p className="text-xs text-slate-500">{t('careers_status_loading')}</p>;
    if (isError) return <p className="text-xs text-red-600">{t('careers_status_error')}</p>;

    if (!result) {
      return (
        <p className="text-xs text-slate-500">
          {t('careers_status_hint')}{' '}
          {SAMPLE_REG_IDS.map((regId, index) => (
            <span key={regId}>
              {index > 0 && ` ${t('careers_status_hint_or')} `}
              <button type="button" onClick={() => onQueryChange(regId)} className="underline font-bold text-artha-navy">
                {regId}
              </button>
            </span>
          ))}
          ).
        </p>
      );
    }

    const isPassed = result.status === 'LOLOS';
    return (
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-artha-navy">{result.regId}</span>
            <span
              className={cn(
                'px-2.5 py-0.5 text-[11px] font-bold rounded-full',
                isPassed ? 'bg-artha-navy text-white' : 'bg-slate-200 text-slate-800',
              )}
            >
              {result.status}
            </span>
            <span className="text-xs text-slate-500">• {result.stage}</span>
          </div>
          <p className="text-sm font-bold text-slate-900">
            {result.name} — {result.position} ({result.entity})
          </p>
          <p className="text-xs text-slate-600 mt-1">{pick(result.note)}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="mb-10 p-6 rounded-2xl bg-slate-50 border border-slate-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded bg-artha-navy text-white mb-1">
            {t('careers_status_badge')}
          </span>
          <h3 className="text-base font-extrabold text-artha-navy">{t('careers_status_title')}</h3>
        </div>
        <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label={t('careers_status_input_label')}
            placeholder={t('careers_status_placeholder')}
            className="w-full md:w-72 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium bg-white focus:outline-none focus:border-artha-navy"
          />
          <button
            type="submit"
            className="shrink-0 px-4 py-2 rounded-xl bg-artha-navy text-white text-xs font-bold hover:bg-artha-navy-dark transition"
          >
            {t('careers_status_submit')}
          </button>
        </form>
      </div>
      <div aria-live="polite">{renderResult()}</div>
    </div>
  );
}
