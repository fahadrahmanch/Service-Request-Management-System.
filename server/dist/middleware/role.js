import { AppError } from './errorHandler.js';
export function requireRole(...roles) {
    return (req, _res, next) => {
        if (!req.user) {
            next(new AppError('Authentication required', 401));
            return;
        }
        if (!roles.includes(req.user.role)) {
            next(new AppError('Forbidden: insufficient permissions', 403));
            return;
        }
        next();
    };
}
//# sourceMappingURL=role.js.map