import { useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  AlertTriangle,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Clock,
  ListTodo,
  Plus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/dashboard/StatCard';
import { CompletionProgress } from '../components/dashboard/CompletionProgress';
import { ReminderBanner } from '../components/dashboard/ReminderBanner';
import { TaskList } from '../components/tasks/TaskList';
import { Button } from '../components/common/Button';
import {
  formatLongDate,
  getTimeGreeting,
  isTaskDueToday,
  isTaskOverdue,
  isTaskUpcoming,
} from '../utils/dateUtils';

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    tasks,
    stats,
    loading,
    error,
    searchInput,
    setFilters,
    fetchTasks,
    toggleTask,
    openCreateModal,
    openEditModal,
    requestDeleteTask,
  } = useOutletContext();

  // Ensure Dashboard queries the unfiltered workspace view (respecting search)
  useEffect(() => {
    setFilters((prev) => {
      if (!prev.view && !prev.status && !prev.priority && !prev.category) return prev;
      return { ...prev, view: '', status: '', priority: '', category: '' };
    });
  }, [setFilters]);

  const firstName = (user?.name || 'there').split(' ')[0];
  const todayLabel = formatLongDate(new Date());

  const todaysTasks = tasks.filter((t) => isTaskDueToday(t) || isTaskOverdue(t));
  const upcomingTasks = tasks.filter((t) => isTaskUpcoming(t));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Greeting & Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">{todayLabel}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
            {getTimeGreeting()}, {firstName}
          </h1>
        </div>
        <Button onClick={() => openCreateModal()}>
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      {/* In-app Due Date Reminders */}
      <ReminderBanner reminders={stats?.reminders} onSelectTask={openEditModal} />

      {/* Search Results Mode when user types in Header Search */}
      {searchInput.trim() ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              Search results for &ldquo;{searchInput.trim()}&rdquo;
            </h2>
            <span className="text-xs text-slate-500 dark:text-zinc-400">
              {tasks.length} {tasks.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            onRetry={fetchTasks}
            onToggle={toggleTask}
            onEdit={openEditModal}
            onDelete={requestDeleteTask}
            emptyTitle="No matching tasks"
            emptyDescription="Try searching with a different keyword or clear the search bar."
          />
        </section>
      ) : (
        <>
          {/* Statistics Cards */}
          <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-6">
            <StatCard
              label="Total Tasks"
              value={stats.total}
              icon={ListTodo}
              tone="indigo"
              onClick={() => navigate('/tasks')}
            />
            <StatCard
              label="Completed"
              value={stats.completed}
              icon={CheckCircle2}
              tone="emerald"
              onClick={() => navigate('/completed')}
            />
            <StatCard
              label="Pending"
              value={stats.pending}
              icon={Clock}
              tone="amber"
              onClick={() => navigate('/tasks')}
            />
            <StatCard
              label="Overdue"
              value={stats.overdue}
              icon={AlertTriangle}
              tone="rose"
              onClick={() => navigate('/today')}
            />
            <StatCard
              label="Today"
              value={stats.today}
              icon={CalendarDays}
              tone="sky"
              onClick={() => navigate('/today')}
            />
            <StatCard
              label="Upcoming"
              value={stats.upcoming}
              icon={CalendarClock}
              tone="violet"
              onClick={() => navigate('/upcoming')}
            />
          </section>

          {/* Visual Task Completion Progress */}
          <CompletionProgress
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
            completionRate={stats.completionRate}
          />

          {/* Today's & Upcoming Split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Today's Task List */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    Today&apos;s Focus
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    Tasks due today or overdue
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/today')}
                  className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400"
                >
                  View all
                </button>
              </div>

              <TaskList
                tasks={todaysTasks}
                loading={loading}
                error={error}
                onRetry={fetchTasks}
                onToggle={toggleTask}
                onEdit={openEditModal}
                onDelete={requestDeleteTask}
                onCreate={() => openCreateModal()}
                emptyTitle="Nothing due today"
                emptyDescription="You have no tasks due today. Add a task or plan ahead."
              />
            </section>

            {/* Upcoming Tasks Section */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    Upcoming Tasks
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    Scheduled for future dates
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/upcoming')}
                  className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400"
                >
                  View all
                </button>
              </div>

              <TaskList
                tasks={upcomingTasks.slice(0, 6)}
                loading={loading}
                error={error}
                onRetry={fetchTasks}
                onToggle={toggleTask}
                onEdit={openEditModal}
                onDelete={requestDeleteTask}
                onCreate={() => openCreateModal()}
                emptyTitle="No upcoming tasks"
                emptyDescription="Assign a future due date to any task to see it scheduled here."
              />
            </section>
          </div>
        </>
      )}
    </div>
  );
}
