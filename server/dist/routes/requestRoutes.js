import { Router } from 'express';
import * as requestController from '../controllers/requestController.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import { assignRequestSchema, createRequestSchema, updateStatusSchema, } from '../validators/requestValidator.js';
const router = Router();
router.use(authenticate);
router.get('/stats', requestController.getStats);
router.get('/', requestController.getRequests);
router.post('/', requireRole('admin'), validate(createRequestSchema), requestController.createRequest);
router.patch('/:id/assign', requireRole('admin'), validate(assignRequestSchema), requestController.assignRequest);
router.patch('/:id/status', validate(updateStatusSchema), requestController.updateStatus);
export default router;
//# sourceMappingURL=requestRoutes.js.map