import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { ServiceRequest } from './models/ServiceRequest.js';
import { User } from './models/User.js';
dotenv.config();
async function ensureUser(spec) {
    const existing = await User.findOne({ email: spec.email });
    if (existing) {
        return { user: existing, created: false };
    }
    const user = await User.create(spec);
    return { user, created: true };
}
async function seed() {
    await connectDB();
    try {
        const adminResult = await ensureUser({
            name: 'System Admin',
            email: 'admin@example.com',
            password: 'Admin@123',
            role: 'admin',
        });
        const emp1Result = await ensureUser({
            name: 'Alice Johnson',
            email: 'emp1@example.com',
            password: 'Emp@123',
            role: 'employee',
        });
        const emp2Result = await ensureUser({
            name: 'Bob Smith',
            email: 'emp2@example.com',
            password: 'Emp@123',
            role: 'employee',
        });
        const createdUsers = [adminResult, emp1Result, emp2Result].filter((r) => r.created).length;
        console.log(`Users ready (${createdUsers} newly created, ${3 - createdUsers} already existed).`);
        const existingRequests = await ServiceRequest.countDocuments();
        if (existingRequests > 0) {
            console.log(`Skipped service requests seed (${existingRequests} already exist).`);
            return;
        }
        await ServiceRequest.insertMany([
            {
                title: 'Fix office Wi-Fi router',
                description: 'Third floor conference room Wi-Fi drops intermittently during video calls.',
                status: 'pending',
                priority: 'high',
                assignedTo: emp1Result.user._id,
                createdBy: adminResult.user._id,
            },
            {
                title: 'Install software updates on HR laptops',
                description: 'Apply latest OS security patches to five HR department laptops.',
                status: 'in_progress',
                priority: 'medium',
                assignedTo: emp1Result.user._id,
                createdBy: adminResult.user._id,
            },
            {
                title: 'Replace reception desk monitor',
                description: 'Current display flickers after 10 minutes of use.',
                status: 'completed',
                priority: 'low',
                assignedTo: emp2Result.user._id,
                createdBy: adminResult.user._id,
            },
            {
                title: 'Set up VPN access for new intern',
                description: 'Provision VPN credentials and test remote login.',
                status: 'pending',
                priority: 'medium',
                assignedTo: null,
                createdBy: adminResult.user._id,
            },
            {
                title: 'Decommission legacy test printer',
                description: 'Remove old network printer entry and recycle hardware.',
                status: 'cancelled',
                priority: 'low',
                assignedTo: emp2Result.user._id,
                createdBy: adminResult.user._id,
            },
        ]);
        console.log('Seeded 5 sample service requests.');
    }
    finally {
        await mongoose.disconnect();
        console.log('MongoDB disconnected');
    }
}
seed().catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map