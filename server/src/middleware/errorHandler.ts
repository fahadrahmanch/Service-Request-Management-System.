import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function errorHandler(
  err: Error & { statusCode?: number; name?: string; code?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Zod validation error (if thrown directly instead of safeParse)
  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field: issue.path.join('.') || 'body',
      message: issue.message,
    }));

    res.status(400).json({
      message: 'Validation failed',
      errors,
    });
    return;
  }

  // Invalid MongoDB ObjectId (e.g. /api/requests/123)
  if (err.name === 'CastError') {
    res.status(400).json({ message: 'Invalid ID format' });
    return;
  }

  // Duplicate key error (e.g. duplicate email)
  if (err.code === 11000) {
    res.status(409).json({ message: 'Duplicate entry already exists' });
    return;
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? 'Internal server error' : err.message;

  if (statusCode === 500) {
    console.error('Unhandled error:', err);
  }

  res.status(statusCode).json({ message });
}
