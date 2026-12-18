import mongoose, { Schema } from 'mongoose';
export const REQUEST_STATUSES = ['pending', 'in_progress', 'completed', 'cancelled'];
export const REQUEST_PRIORITIES = ['low', 'medium', 'high'];
const serviceRequestSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: REQUEST_STATUSES,
        default: 'pending',
    },
    priority: {
        type: String,
        enum: REQUEST_PRIORITIES,
        default: 'medium',
    },
    assignedTo: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        default: null,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, {
    timestamps: true,
});
export const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema);
//# sourceMappingURL=ServiceRequest.js.map