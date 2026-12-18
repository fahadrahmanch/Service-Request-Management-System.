import { Types } from 'mongoose';
import { AppError } from '../middleware/errorHandler.js';
import { REQUEST_STATUSES, ServiceRequest, } from '../models/ServiceRequest.js';
import { User } from '../models/User.js';
function assertValidObjectId(id, label) {
    if (!Types.ObjectId.isValid(id)) {
        throw new AppError(`Invalid ${label}`, 400);
    }
}
async function verifyEmployeeExists(employeeId) {
    assertValidObjectId(employeeId, 'employee ID');
    const user = await User.findById(employeeId).select('role').lean();
    if (!user) {
        throw new AppError('Employee not found', 404);
    }
    if (user.role !== 'employee') {
        throw new AppError('Requests can only be assigned to employees', 400);
    }
}
export async function getStats(user) {
    const matchStage = user.role === 'admin' ? {} : { assignedTo: new Types.ObjectId(user.id) };
    const grouped = await ServiceRequest.aggregate([
        { $match: matchStage },
        { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const stats = {
        total: 0,
        pending: 0,
        in_progress: 0,
        completed: 0,
        cancelled: 0,
    };
    for (const entry of grouped) {
        stats[entry._id] = entry.count;
        stats.total += entry.count;
    }
    return stats;
}
export async function getRequests(user, status) {
    const filter = {};
    if (user.role !== 'admin') {
        filter.assignedTo = user.id;
    }
    if (status !== undefined && status !== '') {
        if (!REQUEST_STATUSES.includes(status)) {
            throw new AppError('Invalid status filter', 400);
        }
        filter.status = status;
    }
    return ServiceRequest.find(filter)
        .populate('assignedTo', 'name email')
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 });
}
export async function createRequest(input, createdBy) {
    if (input.assignedTo) {
        await verifyEmployeeExists(input.assignedTo);
    }
    const request = await ServiceRequest.create({
        title: input.title,
        description: input.description,
        priority: input.priority ?? 'medium',
        assignedTo: input.assignedTo ?? null,
        createdBy,
    });
    return request.populate([
        { path: 'assignedTo', select: 'name email' },
        { path: 'createdBy', select: 'name email' },
    ]);
}
export async function assignRequest(requestId, assignedTo) {
    assertValidObjectId(requestId, 'request ID');
    await verifyEmployeeExists(assignedTo);
    const request = await ServiceRequest.findByIdAndUpdate(requestId, { assignedTo }, { returnDocument: 'after', runValidators: true })
        .populate('assignedTo', 'name email')
        .populate('createdBy', 'name email');
    if (!request) {
        throw new AppError('Service request not found', 404);
    }
    return request;
}
export async function updateRequestStatus(requestId, status, user) {
    assertValidObjectId(requestId, 'request ID');
    const request = await ServiceRequest.findById(requestId);
    if (!request) {
        throw new AppError('Service request not found', 404);
    }
    if (user.role !== 'admin' && request.assignedTo?.toString() !== user.id) {
        throw new AppError('Forbidden: you can only update requests assigned to you', 403);
    }
    request.status = status;
    await request.save();
    return request.populate([
        { path: 'assignedTo', select: 'name email' },
        { path: 'createdBy', select: 'name email' },
    ]);
}
//# sourceMappingURL=requestService.js.map