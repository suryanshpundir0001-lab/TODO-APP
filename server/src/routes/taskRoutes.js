import { Router } from 'express';
import * as taskController from '../controllers/taskController.js';
import { requireAuth } from '../middleware/auth.js';
import {
  validateCreateTask,
  validateObjectId,
  validateUpdateTask,
} from '../middleware/validate.js';

const router = Router();

// All task routes require authentication
router.use(requireAuth);

router.get('/stats', taskController.getStats);
router.get('/', taskController.getTasks);
router.post('/', validateCreateTask, taskController.createTask);
router.patch('/:id', validateObjectId, validateUpdateTask, taskController.updateTask);
router.patch('/:id/toggle', validateObjectId, taskController.toggleTask);
router.delete('/:id', validateObjectId, taskController.deleteTask);

export default router;
