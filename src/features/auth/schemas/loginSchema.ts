import { object, string, type InferType } from 'yup';
import type { TranslationKey } from '@/lib/i18n';

/** Message berupa TranslationKey — diterjemahkan saat render via `tError()`. */
const msg = (key: TranslationKey) => key;

export const loginSchema = object({
  email: string().trim().required(msg('validation_email_required')).email(msg('validation_email_invalid')),
  password: string().required(msg('validation_password_required')),
});

export type LoginFormValues = InferType<typeof loginSchema>;

export const loginInitialValues: LoginFormValues = { email: '', password: '' };
