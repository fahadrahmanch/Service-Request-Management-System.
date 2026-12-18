import mongoose from 'mongoose';
export class AppError extends Error {
    statusCode;
    constructor(message, statusCode = 500) {
        super(message);
        this.name = 'AppError';
        this.statusCode = statusCode;
    }
}
export const errorHandler = (err, _req, res, _next) => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({ message: err.message });
        return;
    }
    if (err instanceof mongoose.Error.CastError) {
        res.status(400).json({ message: `Invalid ${err.path}: ${String(err.value)}` });
        return;
    }
    if (err instanceof mongoose.Error.ValidationError) {
        res.status(400).json({ message: err.message });
        return;
    }
    if (typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        err.code === 11000) {
        res.status(409).json({ message: 'Resource already exists' });
        return;
    }
    if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
        res.status(400).json({ message: 'Invalid JSON payload' });
        return;
    }
    if (err instanceof Error &&
        (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError')) {
        res.status(401).json({ message: 'Invalid or expired token' });
        return;
    }
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
};
//# sourceMappingURL=errorHandler.js.map