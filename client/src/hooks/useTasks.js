import { useCallback, useEffect, useState } from 'react';
import { taskService } from '../services/taskService';
import { useToast } from '../context/ToastContext';

/**
 * Custom hook encapsulating task fetching, statistics, and optimistic/verified mutations.
 * Keeps UI components clean and focused on presentation.
 */
export function useTasks(initialFilters = {}) {
  const { toast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
    today: 0,
    upcoming: 0,
    important: 0,
    completionRate: 0,
    categories: [],
    reminders: [],
  });
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    status: '',
    category: '',
    view: '',
    sortBy: 'dueDate',
    sortOrder: 'asc',
    ...initialFilters,
  });

  const fetchTasks = useCallback(async (overrideFilters) => {
    const activeFilters = overrideFilters ?? filters;
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getTasks(activeFilters);
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await taskService.getStats();
      setStats(data);
    } catch {
      // Keep previous stats if transient error
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([fetchTasks(), fetchStats()]);
  }, [fetchTasks, fetchStats]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const createTask = async (payload) => {
    const created = await taskService.createTask(payload);
    toast.success(`"${created.title}" added to your tasks.`, 'Task created');
    await refreshAll();
    return created;
  };

  const updateTask = async (id, payload) => {
    const updated = await taskService.updateTask(id, payload);
    toast.success(`"${updated.title}" has been updated.`, 'Task updated');
    await refreshAll();
    return updated;
  };

  const toggleTask = async (task) => {
    // Optimistically update UI for snappy interaction, then reconcile with server
    setTasks((prev) =>
      prev.map((item) =>
        item._id === task._id ? { ...item, completed: !item.completed } : item
      )
    );
    try {
      const updated = await taskService.toggleTask(task._id);
      toast.success(
        updated.completed ? `"${updated.title}" completed.` : `"${updated.title}" marked pending.`,
        updated.completed ? 'Task completed' : 'Task reopened'
      );
      await refreshAll();
      return updated;
    } catch (err) {
      // Roll back optimistic state on error
      setTasks((prev) =>
        prev.map((item) =>
          item._id === task._id ? { ...item, completed: task.completed } : item
        )
      );
      toast.error(err.message, 'Could not update task');
      throw err;
    }
  };

  const deleteTask = async (task) => {
    await taskService.deleteTask(task._id);
    toast.success(`"${task.title}" was deleted.`, 'Task deleted');
    await refreshAll();
  };

  return {
    tasks,
    stats,
    loading,
    statsLoading,
    error,
    filters,
    setFilters,
    fetchTasks,
    fetchStats,
    refreshAll,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
}
