import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';
import { TaskModal } from '../components/tasks/TaskModal';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { useTasks } from '../hooks/useTasks';
import { useDebounce } from '../hooks/useDebounce';
import { useToast } from '../context/ToastContext';

export function AppLayout() {
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 250);

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultCategory, setDefaultCategory] = useState(undefined);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const taskManager = useTasks();

  useEffect(() => {
    taskManager.setFilters((prev) =>
      prev.search === debouncedSearch ? prev : { ...prev, search: debouncedSearch }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const openCreateModal = (categoryOverride) => {
    setEditingTask(null);
    setDefaultCategory(typeof categoryOverride === 'string' ? categoryOverride : undefined);
    setTaskModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setDefaultCategory(undefined);
    setTaskModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    if (editingTask?._id) {
      await taskManager.updateTask(editingTask._id, payload);
    } else {
      await taskManager.createTask(payload);
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setDeleting(true);
    try {
      await taskManager.deleteTask(taskToDelete);
      setTaskToDelete(null);
    } catch (err) {
      toast.error(err.message, 'Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  const availableCategories = (taskManager.stats?.categories || []).map((c) => c.name);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-zinc-950">
      <Sidebar
        stats={taskManager.stats}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          searchValue={searchInput}
          onSearchChange={setSearchInput}
          onAddTask={() => openCreateModal()}
          reminders={taskManager.stats?.reminders || []}
          onSelectReminder={openEditModal}
        />

        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Outlet
              context={{
                ...taskManager,
                searchInput,
                setSearchInput,
                openCreateModal,
                openEditModal,
                requestDeleteTask: setTaskToDelete,
              }}
            />
          </div>
        </main>
      </div>

      <TaskModal
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={handleSaveTask}
        initialTask={editingTask}
        availableCategories={availableCategories}
        defaultCategory={defaultCategory}
      />

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
        title="Delete task?"
        message={
          taskToDelete
            ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`
            : ''
        }
      />
    </div>
  );
}
