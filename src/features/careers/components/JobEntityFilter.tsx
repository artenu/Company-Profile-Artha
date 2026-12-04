import { useTranslation } from '@/lib/i18n';
import type { EntityFilter } from '@/types';
import { ENTITY_FILTER_OPTIONS } from '../constants';

interface JobEntityFilterProps {
  value: EntityFilter;
  onChange: (value: EntityFilter) => void;
}

export function JobEntityFilter({ value, onChange }: JobEntityFilterProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="job-entity-filter" className="shrink-0 text-xs font-bold text-slate-600">
        {t('careers_filter_label')}
      </label>
      <select
        id="job-entity-filter"
        value={value}
        onChange={(event) => onChange(event.target.value as EntityFilter)}
        className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-artha-navy bg-white focus:outline-none focus:border-artha-navy"
      >
        <option value="ALL">{t('careers_filter_all')}</option>
        {ENTITY_FILTER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
