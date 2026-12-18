import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../middleware/errorHandler.js';
import type { RequestStatus } from '../models/ServiceRequest.js';
import type { UserRole } from '../models/User.js';
import {
  assignServiceRequest,
  createServiceRequest,
  getDashboardStats,
  listServiceRequests,
  updateServiceRequestStatus,
} from '../services/requestService.js';
import type {
  AssignRequestInput,
  CreateRequestInput,
  UpdateRequestStatusInput,
} from '../validators/requestValidator.js';

type RequestActor = {
  id: string;
  role: UserRole;
};

type RequestStatusFilter = RequestStatus | 'all';

const VALID_STATUS_FILTERS: ReadonlySet<string> = new Set<RequestStatusFilter>([
  'all',
  'pending',
  'in_progress',
  'completed',
  'cancelled',
]);

function getActor(req: Request): RequestActor {
  if (!req.user) {
    throw new AppError('Unauthorized', 401);
  }
  return req.user;
}

function getRequestId(req: Request): string {
  const { id } = req.params;
  if (typeof id !== 'string' || !id) {
    throw new AppError('Request ID is required', 400);
  }
  return id;
}

function parseStatusFilter(rawStatus: unknown): RequestStatusFilter | undefined {
  if (rawStatus === undefined || rawStatus === '') {
    return undefined;
  }

  if (typeof rawStatus !== 'string' || !VALID_STATUS_FILTERS.has(rawStatus)) {
    throw new AppError('Invalid status filter', 400);
  }

  return rawStatus as RequestStatusFilter;
}

export async function createRequest(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const actor = getActor(req);
    const request = await createServiceRequest(
      req.body as CreateRequestInput,
      actor
    );
    res.status(201).json({ request });
  } catch (error) {
    next(error);
  }
}

export async function getRequests(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const actor = getActor(req);
    const status = parseStatusFilter(req.query.status);
    const requests = await listServiceRequests(actor, status);
    res.status(200).json({ requests });
  } catch (error) {
    next(error);
  }
}

export async function assignRequest(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const requestId = getRequestId(req);
    const request = await assignServiceRequest(
      requestId,
      req.body as AssignRequestInput
    );
    res.status(200).json({ request });
  } catch (error) {
    next(error);
  }
}

export async function updateStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const actor = getActor(req);
    const requestId = getRequestId(req);
    const request = await updateServiceRequestStatus(
      requestId,
      req.body as UpdateRequestStatusInput,
      actor
    );
    res.status(200).json({ request });
  } catch (error) {
    next(error);
  }
}

export async function getStats(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const actor = getActor(req);
    const stats = await getDashboardStats(actor);
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
}
