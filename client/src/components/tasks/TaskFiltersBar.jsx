import { ArrowUpDown, Filter, RotateCcw } from 'lucide-react';
import { DEFAULT_CATEGORIES } from '../../utils/taskUtils';

export function TaskFiltersBar({
  filters,
  onChange,
  categories = [],
  hideStatusFilter = false,
  hidePriorityFilter = false,
  hideCategoryFilter = false,
}) {
  const mergedCategories = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories]));

  const hasActiveFilters =
    Boolean(filters.priority && !hidePriorityFilter) ||
    Boolean(filters.status && !hideStatusFilter) ||
    Boolean(filters.category && !hideCategoryFilter) ||
    Boolean(filters.search);

  const resetFilters = () => {
    onChange({
      ...filters,
      search: '',
      priority: hidePriorityFilter ? filters.priority : '',
      status: hideStatusFilter ? filters.status : '',
      category: hideCategoryFilter ? filters.category : '',
      sortBy: 'dueDate',
      sortOrder: 'asc',
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-zinc-400">
          <Filter className="h-3.5 w-3.5" />
          Filter
        </span>

        {!hidePriorityFilter && (
          <select
            aria-label="Filter by priority"
            value={filters.priority}
            onChange={(e) => onChange({ ...filters, priority: e.target.value })}
            className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 focus:border-brand-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        )}

        {!hideStatusFilter && (
          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(e) => onChange({ ...filters, status: e.target.value })}
            className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 focus:border-brand-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        )}

        {!hideCategoryFilter && (
          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(e) => onChange({ ...filters, category: e.target.value })}
            className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 focus:border-brand-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <option value="">All Categories</option>
            {mergedCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        )}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Sorting */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-zinc-400">
          <ArrowUpDown className="h-3.5 w-3.5" />
          Sort
        </span>
        <select
          aria-label="Sort tasks by"
          value={`${filters.sortBy}:${filters.sortOrder}`}
          onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split(':');
            onChange({ ...filters, sortBy, sortOrder });
          }}
          className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 focus:border-brand-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
        >
          <option value="dueDate:asc">Due date (Earliest first)</option>
          <option value="dueDate:desc">Due date (Latest first)</option>
          <option value="createdAt:desc">Created (Newest first)</option>
          <option value="createdAt:asc">Created (Oldest first)</option>
        </select>
      </div>
    </div>
  );
}
