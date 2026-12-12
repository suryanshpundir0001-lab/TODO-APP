import { useState, useRef, useEffect } from 'react';
import { Bell, Menu, Moon, Plus, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../common/Button';
import { formatDueDate, isTaskOverdue } from '../../utils/dateUtils';

export function Header({
  onOpenSidebar,
  searchValue,
  onSearchChange,
  onAddTask,
  reminders = [],
  onSelectReminder,
}) {
  const { theme, toggleTheme } = useTheme();
  const [showReminders, setShowReminders] = useState(false);
  const popoverRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setShowReminders(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 dark:border-zinc-800 dark:bg-zinc-950/85">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks by title or description..."
            aria-label="Search tasks"
            className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-9 pr-8 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:bg-zinc-900"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* Reminders Popover */}
        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setShowReminders((prev) => !prev)}
            aria-label="Due date reminders"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Bell className="h-4 w-4" />
            {reminders.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                {reminders.length}
              </span>
            )}
          </button>

          {showReminders && (
            <div className="absolute right-0 mt-2 w-80 animate-scale-in rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-zinc-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                  Due Date Reminders
                </span>
                <span className="text-[11px] text-slate-400 dark:text-zinc-500">
                  {reminders.length} active
                </span>
              </div>
              {reminders.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500 dark:text-zinc-400">
                  No overdue or due-today tasks.
                </p>
              ) : (
                <div className="mt-2 max-h-64 space-y-1.5 overflow-y-auto">
                  {reminders.map((task) => {
                    const overdue = isTaskOverdue(task);
                    return (
                      <button
                        key={task._id}
                        type="button"
                        onClick={() => {
                          setShowReminders(false);
                          onSelectReminder?.(task);
                        }}
                        className="flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-slate-50 dark:hover:bg-zinc-800"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-slate-800 dark:text-zinc-100">
                            {task.title}
                          </p>
                          <p
                            className={`text-[11px] ${
                              overdue
                                ? 'font-medium text-rose-600 dark:text-rose-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            {overdue ? 'Overdue · ' : 'Due '}
                            {formatDueDate(task.dueDate)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Light / Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Add Task CTA */}
        <Button onClick={onAddTask} size="md">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Task</span>
        </Button>
      </div>
    </header>
  );
}
