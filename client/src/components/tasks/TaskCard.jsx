import { Calendar, Check, Flag, Pencil, Trash2 } from 'lucide-react';
import { formatDueDate, isTaskDueToday, isTaskOverdue } from '../../utils/dateUtils';
import { getCategoryColorClass, PRIORITY_CONFIG } from '../../utils/taskUtils';

export function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const overdue = isTaskOverdue(task);
  const dueToday = isTaskDueToday(task);
  const dueDateLabel = formatDueDate(task.dueDate);

  return (
    <div
      className={`group relative flex items-start gap-3.5 rounded-xl border border-l-[3px] bg-white p-4 transition-all duration-150 hover:shadow-soft dark:bg-zinc-900/90 ${
        priority.borderAccent
      } ${
        task.completed
          ? 'border-slate-200/70 bg-slate-50/70 opacity-80 dark:border-zinc-800/70 dark:bg-zinc-900/50'
          : 'border-slate-200/90 dark:border-zinc-800'
      }`}
    >
      {/* Completion Toggle Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(task)}
        aria-label={task.completed ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ${
          task.completed
            ? 'border-brand-600 bg-brand-600 text-white dark:border-brand-500 dark:bg-brand-500'
            : 'border-slate-300 bg-white text-transparent hover:border-brand-500 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:border-brand-400'
        }`}
      >
        <Check className="h-3 w-3 stroke-[3]" />
      </button>

      {/* Main Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`text-sm font-medium leading-snug transition-colors ${
              task.completed
                ? 'text-slate-400 line-through dark:text-zinc-500'
                : 'text-slate-900 dark:text-zinc-100'
            }`}
          >
            {task.title}
          </h3>

          {/* Action Buttons */}
          <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
            <button
              type="button"
              onClick={() => onEdit(task)}
              aria-label={`Edit "${task.title}"`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(task)}
              aria-label={`Delete "${task.title}"`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-500 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {task.description && (
          <p
            className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
              task.completed
                ? 'text-slate-400 dark:text-zinc-500'
                : 'text-slate-500 dark:text-zinc-400'
            }`}
          >
            {task.description}
          </p>
        )}

        {/* Meta Pills */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium ${priority.badgeClass}`}
          >
            <Flag className="h-2.5 w-2.5" />
            {priority.label}
          </span>

          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${getCategoryColorClass(
              task.category
            )}`}
          >
            {task.category || 'Personal'}
          </span>

          {dueDateLabel && (
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                overdue
                  ? 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/25'
                  : dueToday && !task.completed
                    ? 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-600/20 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-500/25'
                    : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              <Calendar className="h-3 w-3" />
              {overdue ? `Overdue · ${dueDateLabel}` : dueDateLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
