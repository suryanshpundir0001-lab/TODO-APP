import { useEffect } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { FolderKanban, Plus } from 'lucide-react';
import { TaskFiltersBar } from '../components/tasks/TaskFiltersBar';
import { TaskList } from '../components/tasks/TaskList';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { getCategoryColorClass } from '../utils/taskUtils';

export function CategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('selected') || '';

  const {
    tasks,
    stats,
    loading,
    error,
    filters,
    setFilters,
    fetchTasks,
    toggleTask,
    openCreateModal,
    openEditModal,
    requestDeleteTask,
  } = useOutletContext();

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      view: '',
      status: '',
      priority: '',
      category: selectedCategory,
    }));
  }, [selectedCategory, setFilters]);

  const categories = stats?.categories || [];

  const handleSelectCategory = (name) => {
    if (name === selectedCategory) {
      setSearchParams({});
    } else {
      setSearchParams({ selected: name });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
            Categories
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Group and browse your tasks by project, area, or life domain.
          </p>
        </div>
        <Button onClick={() => openCreateModal(selectedCategory || undefined)}>
          <Plus className="h-4 w-4" />
          {selectedCategory ? `Add to ${selectedCategory}` : 'Add Task'}
        </Button>
      </div>

      {/* Category Cards Grid */}
      {categories.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No categories yet"
          description="Create a task and assign a category to see category breakdowns here."
          actionLabel="Create First Task"
          onAction={() => openCreateModal()}
        />
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            const rate = cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleSelectCategory(cat.name)}
                className={`rounded-2xl border p-4 text-left transition-all duration-150 ${
                  isSelected
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20 dark:border-brand-400 dark:bg-brand-500/10'
                    : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-soft dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getCategoryColorClass(
                      cat.name
                    )}`}
                  >
                    {cat.name}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                    {cat.total} {cat.total === 1 ? 'task' : 'tasks'}
                  </span>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-300"
                    style={{ width: `${rate}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400">
                  <span>{cat.pending} pending</span>
                  <span>{rate}% done</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Filtered Tasks for Selected Category */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            {selectedCategory ? `${selectedCategory} Tasks` : 'All Categorized Tasks'}
          </h2>
          {selectedCategory && (
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400"
            >
              Show all categories
            </button>
          )}
        </div>

        <TaskFiltersBar
          filters={filters}
          onChange={setFilters}
          categories={categories.map((c) => c.name)}
          hideCategoryFilter={Boolean(selectedCategory)}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          error={error}
          onRetry={fetchTasks}
          onToggle={toggleTask}
          onEdit={openEditModal}
          onDelete={requestDeleteTask}
          onCreate={() => openCreateModal(selectedCategory || undefined)}
          emptyTitle={
            selectedCategory ? `No tasks in "${selectedCategory}"` : 'No tasks found'
          }
          emptyDescription="Add a task to this category or adjust your filters."
        />
      </div>
    </div>
  );
}
