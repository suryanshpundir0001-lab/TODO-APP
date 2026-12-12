import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ICONS = {
  success: {
    icon: CheckCircle2,
    classes: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-500/30',
  },
  error: {
    icon: AlertCircle,
    classes: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-200 dark:border-rose-500/30',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-500/30',
  },
  info: {
    icon: Info,
    classes: 'text-brand-600 dark:text-brand-400',
    border: 'border-brand-200 dark:border-brand-500/30',
  },
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((t) => {
        const config = ICONS[t.type] || ICONS.info;
        const Icon = config.icon;
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-white p-3.5 shadow-lg animate-slide-in-right dark:bg-zinc-900 ${config.border}`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.classes}`} />
            <div className="min-w-0 flex-1">
              {t.title && (
                <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">{t.title}</p>
              )}
              {t.message && (
                <p className="mt-0.5 text-xs text-slate-600 dark:text-zinc-400">{t.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeToast(t.id)}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
