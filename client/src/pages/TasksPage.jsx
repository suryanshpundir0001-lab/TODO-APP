import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { TaskFiltersBar } from '../components/tasks/TaskFiltersBar';
import { TaskList } from '../components/tasks/TaskList';
import { Button } from '../components/common/Button';

const VIEW_META = {
  all: {
    title: 'My Tasks',
    subtitle: 'View, search, filter, and organize every task in your workspace.',
    viewParam: '',
    emptyTitle: 'No tasks in your workspace',
    emptyDescription: 'Click "Add Task" to create your first task and start organizing your work.',
  },
  today: {
    title: 'Today',
    subtitle: 'Tasks due today so you can stay focused on immediate priorities.',
    viewParam: 'today',
    emptyTitle: 'Nothing scheduled for today',
    emptyDescription: 'Tasks with today’s due date will appear right here.',
  },
  upcoming: {
    title: 'Upcoming',
    subtitle: 'Pending tasks scheduled for tomorrow and beyond.',
    viewParam: 'upcoming',
    emptyTitle: 'No upcoming tasks',
    emptyDescription: 'Schedule tasks with future due dates to plan your week ahead.',
  },
  completed: {
    title: 'Completed',
    subtitle: 'Everything you have finished—great progress.',
    viewParam: 'completed',
    hideStatusFilter: true,
    emptyTitle: 'No completed tasks yet',
    emptyDescription: 'Check off any task to see your completed accomplishments here.',
  },
  important: {
    title: 'Important',
    subtitle: 'High-priority tasks that deserve your top attention.',
    viewParam: 'important',
    hidePriorityFilter: true,
    emptyTitle: 'No high-priority tasks',
    emptyDescription: 'Mark any task as High priority to surface it in this view.',
  },
};

export function TasksPage({ mode = 'all' }) {
  const meta = VIEW_META[mode] || VIEW_META.all;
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
      view: meta.viewParam,
      status: '',
      priority: '',
      category: '',
    }));
  }, [meta.viewParam, setFilters]);

  const categories = (stats?.categories || []).map((c) => c.name);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
            {meta.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">{meta.subtitle}</p>
        </div>

        <Button onClick={() => openCreateModal()}>
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      <TaskFiltersBar
        filters={filters}
        onChange={setFilters}
        categories={categories}
        hideStatusFilter={meta.hideStatusFilter}
        hidePriorityFilter={meta.hidePriorityFilter}
      />

      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onRetry={fetchTasks}
        onToggle={toggleTask}
        onEdit={openEditModal}
        onDelete={requestDeleteTask}
        onCreate={() => openCreateModal()}
        emptyTitle={meta.emptyTitle}
        emptyDescription={meta.emptyDescription}
      />
    </div>
  );
}
