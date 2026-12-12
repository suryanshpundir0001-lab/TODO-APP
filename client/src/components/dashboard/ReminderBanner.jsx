import { BellRing, ChevronRight } from 'lucide-react';
import { formatDueDate, isTaskOverdue } from '../../utils/dateUtils';

export function ReminderBanner({ reminders = [], onSelectTask }) {
  if (!reminders || reminders.length === 0) return null;

  const overdueCount = reminders.filter((t) => isTaskOverdue(t)).length;
  const dueTodayCount = reminders.length - overdueCount;

  return (
    <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/25 dark:bg-amber-500/10">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
            <BellRing className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
              Due Date Reminders
            </p>
            <p className="mt-0.5 text-xs text-amber-800/80 dark:text-amber-300/80">
              {overdueCount > 0 && `${overdueCount} overdue`}
              {overdueCount > 0 && dueTodayCount > 0 && ' · '}
              {dueTodayCount > 0 && `${dueTodayCount} due today`}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {reminders.slice(0, 3).map((task) => {
          const overdue = isTaskOverdue(task);
          return (
            <button
              key={task._id}
              type="button"
              onClick={() => onSelectTask(task)}
              className="flex items-center justify-between gap-2 rounded-xl border border-amber-200/70 bg-white/90 px-3 py-2 text-left transition-colors hover:bg-white dark:border-amber-500/20 dark:bg-zinc-900/90 dark:hover:bg-zinc-900"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-800 dark:text-zinc-100">
                  {task.title}
                </p>
                <p
                  className={`text-[11px] font-medium ${
                    overdue
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {overdue ? 'Overdue · ' : 'Due '}
                  {formatDueDate(task.dueDate)}
                </p>
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
