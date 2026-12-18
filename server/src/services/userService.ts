import { User } from '../models/User.js';

export async function listEmployees() {
  return User.find({ role: 'employee' })
    .select('_id name email role')
    .sort({ name: 1 });
}

