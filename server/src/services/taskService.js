import { Task } from '../models/Task.js';
import { AppError } from '../utils/AppError.js';
import { getTodayBounds, parseDueDate } from '../utils/dateHelpers.js';

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function createTask(userId, payload) {
  const dueDate = parseDueDate(payload.dueDate);
  const task = await Task.create({
    userId,
    title: payload.title.trim(),
    description: (payload.description || '').trim(),
    priority: payload.priority || 'medium',
    category: (payload.category || 'Personal').trim(),
    dueDate: dueDate ?? null,
    completed: Boolean(payload.completed),
  });

  return task.toJSON();
}

export async function getTasks(userId, query = {}) {
  const filter = { userId };
  const { startOfToday, endOfToday } = getTodayBounds();

  if (query.search && query.search.trim()) {
    const regex = new RegExp(escapeRegex(query.search.trim()), 'i');
    filter.$or = [{ title: regex }, { description: regex }];
  }

  if (['low', 'medium', 'high'].includes(query.priority)) {
    filter.priority = query.priority;
  }

  if (query.status === 'completed') {
    filter.completed = true;
  } else if (query.status === 'pending') {
    filter.completed = false;
  }

  if (query.category && query.category.trim()) {
    filter.category = query.category.trim();
  }

  switch (query.view) {
    case 'today':
      filter.dueDate = { $gte: startOfToday, $lte: endOfToday };
      break;
    case 'upcoming':
      filter.completed = false;
      filter.dueDate = { $gt: endOfToday };
      break;
    case 'completed':
      filter.completed = true;
      break;
    case 'important':
      filter.priority = 'high';
      break;
    case 'overdue':
      filter.completed = false;
      filter.dueDate = { $lt: startOfToday };
      break;
    default:
      break;
  }

  const sortBy = query.sortBy === 'createdAt' ? 'createdAt' : 'dueDate';
  const sortOrder = query.sortOrder === 'desc' ? -1 : 1;

  let tasks = await Task.find(filter)
    .sort(sortBy === 'createdAt' ? { createdAt: sortOrder } : { dueDate: sortOrder, createdAt: -1 })
    .lean();

  // Keep tasks with due dates ahead of undated tasks when sorting by dueDate ascending
  if (sortBy === 'dueDate' && sortOrder === 1) {
    const dated = tasks.filter((t) => t.dueDate !== null && t.dueDate !== undefined);
    const undated = tasks.filter((t) => t.dueDate === null || t.dueDate === undefined);
    tasks = [...dated, ...undated];
  }

  return tasks;
}

export async function getTaskStats(userId) {
  const { startOfToday, endOfToday } = getTodayBounds();

  const tasks = await Task.find({ userId }).lean();

  let completed = 0;
  let pending = 0;
  let overdue = 0;
  let today = 0;
  let upcoming = 0;
  let important = 0;

  const categoryMap = new Map();
  const reminders = [];

  for (const task of tasks) {
    if (task.completed) {
      completed += 1;
    } else {
      pending += 1;
    }

    if (task.priority === 'high' && !task.completed) {
      important += 1;
    }

    const due = task.dueDate ? new Date(task.dueDate) : null;
    if (due) {
      if (!task.completed && due < startOfToday) {
        overdue += 1;
        reminders.push(task);
      } else if (due >= startOfToday && due <= endOfToday) {
        today += 1;
        if (!task.completed) {
          reminders.push(task);
        }
      } else if (!task.completed && due > endOfToday) {
        upcoming += 1;
      }
    }

    const catName = task.category || 'Personal';
    if (!categoryMap.has(catName)) {
      categoryMap.set(catName, { name: catName, total: 0, completed: 0, pending: 0 });
    }
    const cat = categoryMap.get(catName);
    cat.total += 1;
    if (task.completed) {
      cat.completed += 1;
    } else {
      cat.pending += 1;
    }
  }

  const total = tasks.length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  reminders.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const categories = Array.from(categoryMap.values()).sort((a, b) => b.total - a.total);

  return {
    total,
    completed,
    pending,
    overdue,
    today,
    upcoming,
    important,
    completionRate,
    categories,
    reminders: reminders.slice(0, 8),
  };
}

export async function updateTask(userId, taskId, payload) {
  const updates = {};

  if (payload.title !== undefined) updates.title = payload.title.trim();
  if (payload.description !== undefined) updates.description = payload.description.trim();
  if (payload.priority !== undefined) updates.priority = payload.priority;
  if (payload.category !== undefined) updates.category = payload.category.trim();
  if (payload.completed !== undefined) updates.completed = payload.completed;
  if (payload.dueDate !== undefined) {
    updates.dueDate = parseDueDate(payload.dueDate) ?? null;
  }

  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId },
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!task) {
    throw new AppError('Task not found.', 404);
  }

  return task.toJSON();
}

export async function toggleTaskCompletion(userId, taskId) {
  const task = await Task.findOne({ _id: taskId, userId });
  if (!task) {
    throw new AppError('Task not found.', 404);
  }

  task.completed = !task.completed;
  await task.save();
  return task.toJSON();
}

export async function deleteTask(userId, taskId) {
  const deleted = await Task.findOneAndDelete({ _id: taskId, userId });
  if (!deleted) {
    throw new AppError('Task not found.', 404);
  }
}
