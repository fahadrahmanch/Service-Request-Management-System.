import { Types } from 'mongoose';
import { z } from 'zod';
import { REQUEST_PRIORITIES, REQUEST_STATUSES } from '../models/ServiceRequest.js';
const objectIdString = (message) => z.string().trim().refine((value) => Types.ObjectId.isValid(value), { message });
export const createRequestSchema = z.object({
    title: z.string().trim().min(1, 'Title is required'),
    description: z.string().trim().min(1, 'Description is required'),
    priority: z.enum(REQUEST_PRIORITIES).optional(),
    assignedTo: objectIdString('Invalid employee ID').nullable().optional(),
});
export const assignRequestSchema = z.object({
    assignedTo: objectIdString('Invalid employee ID'),
});
export const updateStatusSchema = z.object({
    status: z.enum(REQUEST_STATUSES),
});
//# sourceMappingURL=requestValidator.js.map