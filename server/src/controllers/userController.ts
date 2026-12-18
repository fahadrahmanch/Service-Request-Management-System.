import type { Request, Response, NextFunction } from 'express';
import { listEmployees } from '../services/userService.js';

export async function getEmployees(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const employees = await listEmployees();
    res.status(200).json({ employees });
  } catch (error) {
    next(error);
  }
}

