import { useTranslation } from '@/lib/i18n';
import type { Job } from '@/types';

interface JobCardProps {
  job: Job;
  onApply: (job: Job) => void;
}

export function JobCard({ job, onApply }: JobCardProps) {
  const { t, pick } = useTranslation();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-artha-navy hover:shadow-lg transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-artha-navy text-white">{job.entity}</span>
            <span className="text-xs font-semibold text-slate-600">{job.entityFull}</span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-medium text-artha-blue">{job.dept}</span>
          </div>
          <h4 className="text-lg font-bold text-artha-navy">{pick(job.title)}</h4>
          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-500">
            <span>📍 {job.location}</span>
            <span>💼 {job.type}</span>
            <span>
              ⏳ {t('careers_deadline')}: {job.deadline}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {job.portals.map((portal) => (
            <span
              key={portal}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-slate-100 text-slate-700 border border-slate-200"
            >
              {portal}
            </span>
          ))}
          <button
            type="button"
            onClick={() => onApply(job)}
            className="ml-1 px-4 py-2.5 rounded-xl bg-artha-navy hover:bg-artha-navy-dark text-white text-xs font-bold transition shadow-sm"
          >
            {t('careers_apply')}
          </button>
        </div>
      </div>

      <div className="pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">{t('careers_criteria_heading')}</p>
        <ul className="grid sm:grid-cols-3 gap-2.5">
          {pick(job.criteria).map((criterion) => (
            <li
              key={criterion}
              className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-100 flex items-start gap-2"
            >
              <span className="text-artha-navy font-bold">✓</span>
              <span>{criterion}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
