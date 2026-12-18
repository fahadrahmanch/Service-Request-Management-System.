import { Router } from 'express';
import {
  assignRequest,
  createRequest,
  getRequests,
  getStats,
  updateStatus,
} from '../controllers/requestController.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';
import { validate } from '../middleware/validate.js';
import {
  assignRequestSchema,
  createRequestSchema,
  updateRequestStatusSchema,
} from '../validators/requestValidator.js';

const router = Router();

router.use(authenticate);

router.get('/stats', getStats);
router.get('/', getRequests);
router.post('/', requireRole('admin'), validate(createRequestSchema), createRequest);
router.patch(
  '/:id/assign',
  requireRole('admin'),
  validate(assignRequestSchema),
  assignRequest
);
router.patch('/:id/status', validate(updateRequestStatusSchema), updateStatus);

export default router;

