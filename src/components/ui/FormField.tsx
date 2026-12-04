import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormField({ label, error, className, id, ...inputProps }: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-1.5 block text-xs font-bold text-slate-700">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'h-11 w-full rounded-xl border bg-slate-50/60 px-4 text-sm text-artha-ink transition placeholder:text-slate-400',
          'focus:border-artha-blue focus:bg-white focus:outline-none focus:ring-4 focus:ring-artha-blue/15 focus-visible:ring-offset-0',
          error ? 'border-red-400' : 'border-slate-200 hover:border-slate-300',
        )}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
