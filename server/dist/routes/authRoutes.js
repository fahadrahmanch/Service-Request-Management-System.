import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import { loginSchema } from '../validators/authValidator.js';
const router = Router();
router.post('/login', validate(loginSchema), authController.login);
router.get('/employees', authenticate, requireRole('admin'), authController.getEmployees);
export default router;
//# sourceMappingURL=authRoutes.js.map