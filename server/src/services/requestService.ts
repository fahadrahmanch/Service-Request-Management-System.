import { Types } from 'mongoose';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { User } from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';
import type {
  CreateRequestInput,
  UpdateRequestStatusInput,
  AssignRequestInput,
} from '../validators/requestValidator.js';

interface ActorContext {
  id: string;
  role: 'admin' | 'employee';
}

export async function createServiceRequest(input: CreateRequestInput, actor: ActorContext) {
  if (input.assignedTo) {
    const assignee = await User.findById(input.assignedTo).select('role');
    if (!assignee) {
      throw new AppError('Assigned employee not found', 404);
    }
    if (assignee.role !== 'employee') {
      throw new AppError('Requests can only be assigned to employees', 400);
    }
  }

  const request = await ServiceRequest.create({
    title: input.title,
    description: input.description,
    priority: input.priority ?? 'medium',
    status: input.assignedTo ? 'in_progress' : 'pending',
    createdBy: new Types.ObjectId(actor.id),
    assignedTo: input.assignedTo ? new Types.ObjectId(input.assignedTo) : null,
  });

  return request.populate([
    { path: 'createdBy', select: 'name email role' },
    { path: 'assignedTo', select: 'name email role' },
  ]);
}

export async function listServiceRequests(actor: ActorContext, status?: string) {
  const filter: Record<string, unknown> = {};

  if (actor.role === 'employee') {
    filter.assignedTo = new Types.ObjectId(actor.id);
  }

  if (status && status !== 'all') {
    filter.status = status;
  }

  return ServiceRequest.find(filter)
    .sort({ createdAt: -1 })
    .populate('createdBy', 'name email role')
    .populate('assignedTo', 'name email role');
}

export async function assignServiceRequest(requestId: string, input: AssignRequestInput) {
  const employee = await User.findById(input.assignedTo).select('role');
  if (!employee) {
    throw new AppError('Employee not found', 404);
  }
  if (employee.role !== 'employee') {
    throw new AppError('Requests can only be assigned to employees', 400);
  }

  const updated = await ServiceRequest.findByIdAndUpdate(
    requestId,
    {
      assignedTo: new Types.ObjectId(input.assignedTo),
      status: 'in_progress',
    },
    { new: true }
  ).populate([
    { path: 'createdBy', select: 'name email role' },
    { path: 'assignedTo', select: 'name email role' },
  ]);

  if (!updated) {
    throw new AppError('Service request not found', 404);
  }

  return updated;
}

export async function updateServiceRequestStatus(
  requestId: string,
  input: UpdateRequestStatusInput,
  actor: ActorContext
) {
  const existing = await ServiceRequest.findById(requestId);
  if (!existing) {
    throw new AppError('Service request not found', 404);
  }

  if (actor.role === 'employee' && existing.assignedTo?.toString() !== actor.id) {
    throw new AppError('You can only update requests assigned to you', 403);
  }

  existing.status = input.status;
  await existing.save();

  return existing.populate([
    { path: 'createdBy', select: 'name email role' },
    { path: 'assignedTo', select: 'name email role' },
  ]);
}

export async function getDashboardStats(actor: ActorContext) {
  const matchStage =
    actor.role === 'employee'
      ? [{ $match: { assignedTo: new Types.ObjectId(actor.id) } }]
      : [];

  const rows = await ServiceRequest.aggregate([
    ...matchStage,
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  const stats = {
    total: 0,
    pending: 0,
    in_progress: 0,
    completed: 0,
    cancelled: 0,
  };

  for (const row of rows) {
    const key = row._id as keyof typeof stats;
    if (key in stats && key !== 'total') {
      stats[key] = row.count;
      stats.total += row.count;
    }
  }

  return stats;
}
