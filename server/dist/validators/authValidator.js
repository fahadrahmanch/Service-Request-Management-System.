import { z } from 'zod';
export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email('Invalid email address')),
    password: z.string().min(1, 'Password is required'),
});
//# sourceMappingURL=authValidator.js.map