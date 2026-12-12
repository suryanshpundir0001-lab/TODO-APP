import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';
import { parseDueDate } from '../utils/dateHelpers.js';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const VALID_PRIORITIES = ['low', 'medium', 'high'];

export function validateRegister(req, _res, next) {
  const { name, email, password } = req.body || {};
  const errors = [];

  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    errors.push({ field: 'name', message: 'Name must be between 2 and 80 characters.' });
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
    errors.push({ field: 'password', message: 'Password must be between 6 and 128 characters.' });
  }

  if (errors.length > 0) {
    return next(new AppError(errors[0].message, 400, errors));
  }
  return next();
}

export function validateLogin(req, _res, next) {
  const { email, password } = req.body || {};
  const errors = [];

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }
  if (typeof password !== 'string' || password.length === 0) {
    errors.push({ field: 'password', message: 'Password is required.' });
  }

  if (errors.length > 0) {
    return next(new AppError(errors[0].message, 400, errors));
  }
  return next();
}

export function validateProfileUpdate(req, _res, next) {
  const { name } = req.body || {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    return next(new AppError('Name must be between 2 and 80 characters.', 400));
  }
  return next();
}

export function validatePasswordChange(req, _res, next) {
  const { currentPassword, newPassword } = req.body || {};
  if (typeof currentPassword !== 'string' || !currentPassword) {
    return next(new AppError('Current password is required.', 400));
  }
  if (typeof newPassword !== 'string' || newPassword.length < 6 || newPassword.length > 128) {
    return next(new AppError('New password must be between 6 and 128 characters.', 400));
  }
  return next();
}

export function validateObjectId(req, _res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return next(new AppError('Invalid task identifier.', 400));
  }
  return next();
}

export function validateCreateTask(req, _res, next) {
  const { title, description, priority, category, dueDate, completed } = req.body || {};
  const errors = [];

  if (typeof title !== 'string' || title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Task title is required.' });
  } else if (title.trim().length > 160) {
    errors.push({ field: 'title', message: 'Title cannot exceed 160 characters.' });
  }

  if (description !== undefined && (typeof description !== 'string' || description.length > 1000)) {
    errors.push({ field: 'description', message: 'Description cannot exceed 1000 characters.' });
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    errors.push({ field: 'priority', message: 'Priority must be low, medium, or high.' });
  }

  if (
    category !== undefined &&
    (typeof category !== 'string' || category.trim().length === 0 || category.trim().length > 50)
  ) {
    errors.push({ field: 'category', message: 'Category must be between 1 and 50 characters.' });
  }

  if (dueDate !== undefined && dueDate !== null && dueDate !== '') {
    const parsed = parseDueDate(dueDate);
    if (parsed === undefined) {
      errors.push({ field: 'dueDate', message: 'Due date is not a valid date.' });
    }
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push({ field: 'completed', message: 'Completed must be a boolean.' });
  }

  if (errors.length > 0) {
    return next(new AppError(errors[0].message, 400, errors));
  }
  return next();
}

export function validateUpdateTask(req, _res, next) {
  const { title, description, priority, category, dueDate, completed } = req.body || {};
  const errors = [];

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0 || title.trim().length > 160) {
      errors.push({ field: 'title', message: 'Title must be between 1 and 160 characters.' });
    }
  }

  if (description !== undefined && (typeof description !== 'string' || description.length > 1000)) {
    errors.push({ field: 'description', message: 'Description cannot exceed 1000 characters.' });
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    errors.push({ field: 'priority', message: 'Priority must be low, medium, or high.' });
  }

  if (
    category !== undefined &&
    (typeof category !== 'string' || category.trim().length === 0 || category.trim().length > 50)
  ) {
    errors.push({ field: 'category', message: 'Category must be between 1 and 50 characters.' });
  }

  if (dueDate !== undefined && dueDate !== null && dueDate !== '') {
    const parsed = parseDueDate(dueDate);
    if (parsed === undefined) {
      errors.push({ field: 'dueDate', message: 'Due date is not a valid date.' });
    }
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push({ field: 'completed', message: 'Completed must be a boolean.' });
  }

  if (errors.length > 0) {
    return next(new AppError(errors[0].message, 400, errors));
  }
  return next();
}
