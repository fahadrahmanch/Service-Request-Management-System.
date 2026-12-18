import { Router } from 'express';
import { getEmployees } from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const router = Router();

router.get('/employees', authenticate, requireRole('admin'), getEmployees);

export default router;

