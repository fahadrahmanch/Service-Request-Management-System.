import jwt from 'jsonwebtoken';
import { USER_ROLES } from '../models/User.js';
import { AppError } from './errorHandler.js';
function isUserRole(value) {
    return typeof value === 'string' && USER_ROLES.includes(value);
}
export const authenticate = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
        next(new AppError('Authentication token is required', 401));
        return;
    }
    const token = authHeader.slice(7).trim();
    if (!token) {
        next(new AppError('Authentication token is required', 401));
        return;
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        next(new Error('JWT_SECRET environment variable is not defined'));
        return;
    }
    try {
        const decoded = jwt.verify(token, secret);
        if (typeof decoded.id !== 'string' || !isUserRole(decoded.role)) {
            next(new AppError('Invalid token payload', 401));
            return;
        }
        req.user = { id: decoded.id, role: decoded.role };
        next();
    }
    catch {
        next(new AppError('Invalid or expired token', 401));
    }
};
//# sourceMappingURL=auth.js.map