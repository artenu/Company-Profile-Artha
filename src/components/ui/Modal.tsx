import { useEffect, type ReactNode } from 'react';
import { useBodyScrollLock } from '@/hooks';
import { cn } from '@/lib/cn';
import { useTranslation } from '@/lib/i18n';
import { CloseIcon } from './icons';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Konten kiri pada baris header (logo / badge). */
  header?: ReactNode;
  className?: string;
  labelledBy?: string;
}

export function Modal({ open, onClose, children, header, className, labelledBy }: ModalProps) {
  const { t } = useTranslation();
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-artha-navy-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={cn(
          'relative w-full animate-scale-in overflow-hidden rounded-3xl bg-white p-7 shadow-lift ring-1 ring-slate-900/5 sm:p-8',
          className,
        )}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-artha-navy via-artha-blue to-artha-sky" aria-hidden="true" />
        <div className="mb-6 flex items-center justify-between gap-4">
          {header ?? <span />}
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common_close')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-artha-navy"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
