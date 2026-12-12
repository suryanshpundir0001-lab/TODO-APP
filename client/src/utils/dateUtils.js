/**
 * Date helper utilities for displaying human-friendly dates,
 * greetings, and overdue/today/upcoming classifications.
 */

export function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatLongDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function startOfDay(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function endOfDay(date = new Date()) {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
}

export function isTaskOverdue(task) {
  if (!task?.dueDate || task.completed) return false;
  const due = new Date(task.dueDate);
  return due < startOfDay(new Date());
}

export function isTaskDueToday(task) {
  if (!task?.dueDate) return false;
  const due = new Date(task.dueDate);
  const todayStart = startOfDay(new Date());
  const todayEnd = endOfDay(new Date());
  return due >= todayStart && due <= todayEnd;
}

export function isTaskUpcoming(task) {
  if (!task?.dueDate || task.completed) return false;
  const due = new Date(task.dueDate);
  return due > endOfDay(new Date());
}

export function formatDueDate(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;

  const today = startOfDay(new Date());
  const target = startOfDay(date);
  const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';

  const sameYear = date.getFullYear() === new Date().getFullYear();
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  }).format(date);
}

/**
 * Convert a Date/ISO string into YYYY-MM-DD for HTML <input type="date">.
 * Uses local date parts so the date picker does not shift by timezone.
 */
export function toDateInputValue(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
