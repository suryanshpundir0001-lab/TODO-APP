import { useEffect, useState } from 'react';
import { Calendar, Folder, Flag } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { DEFAULT_CATEGORIES } from '../../utils/taskUtils';
import { toDateInputValue } from '../../utils/dateUtils';

const INITIAL_FORM = {
  title: '',
  description: '',
  priority: 'medium',
  dueDate: '',
  category: 'Work',
};

export function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  initialTask = null,
  availableCategories = [],
  defaultCategory,
}) {
  const isEditing = Boolean(initialTask?._id);
  const [form, setForm] = useState(INITIAL_FORM);
  const [customCategory, setCustomCategory] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const mergedCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...availableCategories.filter(Boolean)])
  );

  useEffect(() => {
    if (!isOpen) return;

    if (initialTask) {
      const taskCat = initialTask.category || 'Personal';
      const isPreset = mergedCategories.includes(taskCat);
      setForm({
        title: initialTask.title || '',
        description: initialTask.description || '',
        priority: initialTask.priority || 'medium',
        dueDate: toDateInputValue(initialTask.dueDate),
        category: isPreset ? taskCat : '__custom__',
      });
      setCustomCategory(isPreset ? '' : taskCat);
    } else {
      setForm({
        ...INITIAL_FORM,
        category: defaultCategory || 'Work',
      });
      setCustomCategory('');
    }
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialTask, defaultCategory]);

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = 'Task title is required.';
    } else if (form.title.trim().length > 160) {
      nextErrors.title = 'Title cannot exceed 160 characters.';
    }

    if (form.description.length > 1000) {
      nextErrors.description = 'Description cannot exceed 1000 characters.';
    }

    if (form.category === '__custom__' && !customCategory.trim()) {
      nextErrors.category = 'Enter a custom category name or select an existing one.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const resolvedCategory =
      form.category === '__custom__' ? customCategory.trim() : form.category.trim();

    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        category: resolvedCategory || 'Personal',
        dueDate: form.dueDate || null,
      });
      onClose();
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'Create New Task'}
      subtitle={
        isEditing
          ? 'Update details, priority, or schedule for this task.'
          : 'Add a task with priority, due date, and category.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errors.submit && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
            {errors.submit}
          </div>
        )}

        <Input
          label="Task title"
          name="title"
          placeholder="e.g., Finalize Q4 product roadmap"
          value={form.title}
          onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
          error={errors.title}
          autoFocus
        />

        <div className="space-y-1.5">
          <label
            htmlFor="task-description"
            className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
          >
            Description
          </label>
          <textarea
            id="task-description"
            rows={3}
            placeholder="Add context, links, or acceptance notes..."
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500"
          />
          {errors.description && (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Priority Selection */}
          <div className="space-y-1.5">
            <label
              htmlFor="task-priority"
              className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300"
            >
              <Flag className="h-3.5 w-3.5 text-slate-400" />
              Priority
            </label>
            <select
              id="task-priority"
              value={form.priority}
              onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>

          {/* Due Date */}
          <div className="space-y-1.5">
            <label
              htmlFor="task-due-date"
              className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300"
            >
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Due date
            </label>
            <input
              id="task-due-date"
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>

        {/* Category Selection */}
        <div className="space-y-1.5">
          <label
            htmlFor="task-category"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-zinc-300"
          >
            <Folder className="h-3.5 w-3.5 text-slate-400" />
            Category
          </label>
          <select
            id="task-category"
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          >
            {mergedCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="__custom__">+ Custom category...</option>
          </select>

          {form.category === '__custom__' && (
            <div className="pt-1.5">
              <Input
                name="customCategory"
                placeholder="Enter category name (e.g., Marketing)"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                error={errors.category}
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 dark:border-zinc-800">
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? 'Save Changes' : 'Save Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
