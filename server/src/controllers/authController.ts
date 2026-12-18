import type { Request, Response, NextFunction } from 'express';
import { loginUser } from '../services/authService.js';
import type { LoginInput } from '../validators/authValidator.js';

export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await loginUser(req.body as LoginInput);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

