import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import {
  validateLogin,
  validatePasswordChange,
  validateProfileUpdate,
  validateRegister,
} from '../middleware/validate.js';

const router = Router();

router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);

router.get('/me', requireAuth, authController.getMe);
router.patch('/me', requireAuth, validateProfileUpdate, authController.updateProfile);
router.patch('/password', requireAuth, validatePasswordChange, authController.changePassword);

export default router;
