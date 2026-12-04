import { useState, type ChangeEvent, type FormEvent } from 'react';
import { buttonClasses, FormField, Modal } from '@/components/ui';
import { COMPANIES } from '@/constants/companies';
import { useTranslation } from '@/lib/i18n';
import { validateWithSchema, type FieldErrors } from '@/lib/validation';
import { showToast } from '@/stores/useToastStore';
import { useLogin } from '../hooks/useLogin';
import { loginInitialValues, loginSchema, type LoginFormValues } from '../schemas/loginSchema';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const { t, tError } = useTranslation();
  const [values, setValues] = useState<LoginFormValues>(loginInitialValues);
  const [errors, setErrors] = useState<FieldErrors<LoginFormValues>>({});

  const handleClose = () => {
    setValues(loginInitialValues);
    setErrors({});
    onClose();
  };

  const login = useLogin({
    onSuccess: () => {
      handleClose();
      showToast(t('login_success'));
    },
  });

  const handleChange = (field: keyof LoginFormValues) => (event: ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = await validateWithSchema(loginSchema, values);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    login.mutate(result.data);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      className="max-w-md"
      labelledBy="login-modal-title"
      header={<img src={COMPANIES.artha.logo} alt="Artha Login" className="h-8 w-auto" />}
    >
      <h3 id="login-modal-title" className="text-xl font-extrabold tracking-tight text-artha-navy">
        {t('login_title')}
      </h3>
      <p className="mt-1.5 mb-6 text-sm leading-6 text-slate-500">{t('login_subtitle')}</p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField
          label={t('login_email')}
          type="email"
          placeholder="nama@perusahaan.com"
          value={values.email}
          onChange={handleChange('email')}
          error={tError(errors.email)}
          autoComplete="username"
        />
        <FormField
          label={t('login_password')}
          type="password"
          placeholder="••••••••"
          value={values.password}
          onChange={handleChange('password')}
          error={tError(errors.password)}
          autoComplete="current-password"
        />
        {login.isError && <p className="text-xs font-medium text-red-600">{t('login_error')}</p>}
        <button
          type="submit"
          disabled={login.isPending}
          className={buttonClasses({ size: 'lg', className: 'w-full disabled:cursor-wait' })}
        >
          {login.isPending ? t('login_submitting') : t('login_submit')}
        </button>
      </form>
    </Modal>
  );
}
