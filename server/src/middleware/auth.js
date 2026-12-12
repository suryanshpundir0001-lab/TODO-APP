import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAuthToken } from '../utils/token.js';

/**
 * Protects private API endpoints by verifying the JWT Bearer token
 * and attaching the authenticated user document to req.user.
 */
export const requireAuth = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new AppError('Authentication required. Please log in.', 401);
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new AppError('Authentication token is missing.', 401);
  }

  let payload;
  try {
    payload = verifyAuthToken(token);
  } catch {
    throw new AppError('Session expired or invalid token. Please log in again.', 401);
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    throw new AppError('User account no longer exists.', 401);
  }

  req.user = user;
  next();
});
