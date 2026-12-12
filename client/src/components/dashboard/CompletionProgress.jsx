import { CheckCircle2 } from 'lucide-react';

export function CompletionProgress({ total = 0, completed = 0, pending = 0, completionRate = 0 }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Task Completion Progress
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              {completed} of {total} {total === 1 ? 'task' : 'tasks'} completed
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-2xl font-semibold tracking-tight text-brand-600 dark:text-brand-400">
            {completionRate}%
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-400 transition-all duration-500 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, completionRate))}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
        <span>{pending} remaining</span>
        <span>
          {completionRate === 100 && total > 0
            ? 'All caught up!'
            : total === 0
              ? 'Add tasks to track progress'
              : 'Keep the momentum going'}
        </span>
      </div>
    </div>
  );
}
