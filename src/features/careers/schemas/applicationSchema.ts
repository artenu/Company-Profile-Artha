import { object, string, type InferType } from 'yup';
import type { TranslationKey } from '@/lib/i18n';

/** Message berupa TranslationKey — diterjemahkan saat render via `tError()`. */
const msg = (key: TranslationKey) => key;

export const applicationSchema = object({
  fullName: string().trim().required(msg('validation_name_required')).min(3, msg('validation_name_min')),
  email: string().trim().required(msg('validation_email_required')).email(msg('validation_email_invalid')),
  whatsapp: string()
    .trim()
    .required(msg('validation_whatsapp_required'))
    .matches(/^\+?[0-9\s-]{9,16}$/, msg('validation_whatsapp_invalid')),
  cvUrl: string().trim().required(msg('validation_cv_required')).url(msg('validation_cv_invalid')),
});

export type ApplicationFormValues = InferType<typeof applicationSchema>;

export const applicationInitialValues: ApplicationFormValues = {
  fullName: '',
  email: '',
  whatsapp: '',
  cvUrl: '',
};
