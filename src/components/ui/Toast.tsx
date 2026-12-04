import { useToastStore } from '@/stores/useToastStore';
import { CheckIcon } from './icons';

export function Toast() {
  const message = useToastStore((state) => state.message);
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[70] flex max-w-sm animate-fade-up items-center gap-3 rounded-2xl bg-artha-navy-950 px-5 py-4 text-sm font-semibold text-white shadow-lift ring-1 ring-white/10"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
        <CheckIcon className="h-4 w-4" />
      </span>
      <span>{message}</span>
    </div>
  );
}
