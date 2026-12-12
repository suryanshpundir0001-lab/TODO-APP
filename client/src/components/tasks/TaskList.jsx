import { AlertCircle } from 'lucide-react';
import { TaskCard } from './TaskCard';
import { EmptyState } from '../common/EmptyState';
import { Spinner } from '../common/Spinner';

export function TaskList({
  tasks,
  loading,
  error,
  onRetry,
  onToggle,
  onEdit,
  onDelete,
  onCreate,
  emptyTitle,
  emptyDescription,
}) {
  if (loading) {
    return <Spinner label="Loading tasks..." />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="text-xs font-semibold underline underline-offset-2 hover:opacity-80"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <EmptyState
        title={emptyTitle || 'No tasks yet'}
        description={
          emptyDescription || 'Create your first task or adjust your active filters to see tasks here.'
        }
        actionLabel={onCreate ? 'Add Task' : undefined}
        onAction={onCreate}
      />
    );
  }

  return (
    <div className="space-y-2.5 animate-fade-in">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
