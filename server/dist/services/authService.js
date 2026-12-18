import jwt from 'jsonwebtoken';
import { AppError } from '../middleware/errorHandler.js';
import { User } from '../models/User.js';
export async function login(input) {
    const user = await User.findOne({ email: input.email }).select('+password');
    if (!user || !(await user.comparePassword(input.password))) {
        throw new AppError('Invalid email or password', 401);
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET environment variable is not defined');
    }
    const userId = user._id.toString();
    const token = jwt.sign({ id: userId, role: user.role }, secret, { expiresIn: '1d' });
    return {
        token,
        user: {
            id: userId,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}
export async function getEmployees() {
    return User.find({ role: 'employee' }).select('-password').sort({ name: 1 }).lean();
}
//# sourceMappingURL=authService.js.map