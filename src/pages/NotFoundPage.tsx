import { Link } from 'react-router-dom';
import { ArrowLeftIcon, buttonClasses, Container } from '@/components/ui';
import { PAGE_PATHS } from '@/constants/navigation';
import { useTranslation } from '@/lib/i18n';

interface NotFoundPageProps {
  title?: string;
  subtitle?: string;
  backTo?: string;
  backLabel?: string;
}

export function NotFoundPage({ title, subtitle, backTo = PAGE_PATHS.home, backLabel }: NotFoundPageProps) {
  const { t } = useTranslation();

  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-white py-24">
      <div className="bg-grid mask-radial absolute inset-0 -z-10" aria-hidden="true" />
      <Container size="sm" className="animate-fade-up text-center">
        <p className="text-gradient text-[7rem] font-extrabold leading-none tracking-tighter sm:text-[9rem]">404</p>
        <h1 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-artha-navy sm:text-4xl">
          {title ?? t('notfound_title')}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-600">{subtitle ?? t('notfound_subtitle')}</p>
        <Link to={backTo} className={buttonClasses({ size: 'lg', className: 'mt-10' })}>
          <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
          {backLabel ?? t('notfound_back')}
        </Link>
      </Container>
    </section>
  );
}
