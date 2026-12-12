import * as taskService from '../services/taskService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getTasks = asyncHandler(async (req, res) => {
  const tasks = await taskService.getTasks(req.user._id, req.query);
  res.status(200).json({
    success: true,
    data: { tasks, count: tasks.length },
  });
});

export const getStats = asyncHandler(async (req, res) => {
  const stats = await taskService.getTaskStats(req.user._id);
  res.status(200).json({
    success: true,
    data: stats,
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.user._id, req.body);
  res.status(201).json({
    success: true,
    message: 'Task created successfully.',
    data: task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.user._id, req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Task updated successfully.',
    data: task,
  });
});

export const toggleTask = asyncHandler(async (req, res) => {
  const task = await taskService.toggleTaskCompletion(req.user._id, req.params.id);
  res.status(200).json({
    success: true,
    message: task.completed ? 'Task marked as completed.' : 'Task marked as pending.',
    data: task,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.user._id, req.params.id);
  res.status(200).json({
    success: true,
    message: 'Task deleted successfully.',
  });
});
