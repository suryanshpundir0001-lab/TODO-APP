import * as authService from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const register = asyncHandler(async (req, res) => {
  const data = await authService.registerUser(req.body);
  res.status(201).json({
    success: true,
    message: 'Account created successfully.',
    data,
  });
});

export const login = asyncHandler(async (req, res) => {
  const data = await authService.loginUser(req.body);
  res.status(200).json({
    success: true,
    message: 'Logged in successfully.',
    data,
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user.toJSON(),
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await authService.updateUserProfile(req.user._id, req.body);
  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: user,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  await authService.changeUserPassword(req.user._id, req.body);
  res.status(200).json({
    success: true,
    message: 'Password updated successfully.',
  });
});
