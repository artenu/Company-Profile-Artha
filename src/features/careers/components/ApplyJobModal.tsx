import { useState, type ChangeEvent, type FormEvent } from 'react';
import { buttonClasses, FormField, Modal } from '@/components/ui';
import { useTranslation } from '@/lib/i18n';
import { validateWithSchema, type FieldErrors } from '@/lib/validation';
import type { ApplicantStatus, Job } from '@/types';
import { useSubmitApplication } from '../hooks/useSubmitApplication';
import {
  applicationInitialValues,
  applicationSchema,
  type ApplicationFormValues,
} from '../schemas/applicationSchema';

interface ApplyJobModalProps {
  job: Job | null;
  onClose: () => void;
  onSubmitted: (result: ApplicantStatus) => void;
}

export function ApplyJobModal({ job, onClose, onSubmitted }: ApplyJobModalProps) {
  const { t, pick, tError } = useTranslation();
  const [values, setValues] = useState<ApplicationFormValues>(applicationInitialValues);
  const [errors, setErrors] = useState<FieldErrors<ApplicationFormValues>>({});
  const submit = useSubmitApplication({ onSuccess: onSubmitted });

  if (!job) return null;

  const handleChange = (field: keyof ApplicationFormValues) => (event: ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = await validateWithSchema(applicationSchema, values);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    submit.mutate({ jobId: job.id, ...result.data });
  };

  return (
    <Modal
      open
      onClose={onClose}
      className="max-w-lg"
      labelledBy="apply-job-title"
      header={
        <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded bg-artha-navy text-white">
          {t('careers_apply_badge')}
        </span>
      }
    >
      <h3 id="apply-job-title" className="-mt-1 text-lg font-extrabold text-artha-navy">
        {pick(job.title)}
      </h3>
      <p className="text-xs font-semibold text-artha-blue mb-5">
        {job.entityFull} ({job.id})
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          label={t('careers_apply_name')}
          placeholder={t('careers_apply_name_placeholder')}
          value={values.fullName}
          onChange={handleChange('fullName')}
          error={tError(errors.fullName)}
          autoComplete="name"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormField
            label={t('careers_apply_email')}
            type="email"
            placeholder="andi@email.com"
            value={values.email}
            onChange={handleChange('email')}
            error={tError(errors.email)}
            autoComplete="email"
          />
          <FormField
            label={t('careers_apply_whatsapp')}
            type="tel"
            placeholder="0812xxxxxxxx"
            value={values.whatsapp}
            onChange={handleChange('whatsapp')}
            error={tError(errors.whatsapp)}
            autoComplete="tel"
          />
        </div>
        <FormField
          label={t('careers_apply_cv')}
          type="url"
          placeholder="https://linkedin.com/in/username"
          value={values.cvUrl}
          onChange={handleChange('cvUrl')}
          error={tError(errors.cvUrl)}
        />

        {submit.isError && <p className="text-xs font-medium text-red-600">{t('careers_apply_error')}</p>}

        <button
          type="submit"
          disabled={submit.isPending}
          className={buttonClasses({ size: 'lg', className: 'w-full disabled:cursor-wait' })}
        >
          {submit.isPending ? t('careers_apply_submitting') : t('careers_apply_submit')}
        </button>
      </form>
    </Modal>
  );
}
