import { useTranslation } from '@/lib/i18n';
import type { EntityFilter, Job } from '@/types';
import { useJobs } from '../hooks/useJobs';
import { JobCard } from './JobCard';

interface JobListProps {
  entity: EntityFilter;
  onApply: (job: Job) => void;
}

export function JobList({ entity, onApply }: JobListProps) {
  const { t } = useTranslation();
  const { data: jobs, isPending, isError, refetch } = useJobs(entity);

  if (isPending) {
    return (
      <div className="space-y-4" aria-busy="true">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-40 rounded-2xl bg-slate-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 rounded-2xl border border-slate-200 text-center text-xs text-slate-600">
        {t('careers_jobs_error')}{' '}
        <button type="button" onClick={() => refetch()} className="underline font-bold text-artha-navy">
          {t('common_retry')}
        </button>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <p className="p-6 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
        {t('careers_jobs_empty')}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onApply={onApply} />
      ))}
    </div>
  );
}
