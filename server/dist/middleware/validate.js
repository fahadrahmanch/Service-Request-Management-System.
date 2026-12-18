import { z } from 'zod';
export function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body ?? {});
        if (!result.success) {
            res.status(400).json({
                message: 'Validation failed',
                errors: z.flattenError(result.error).fieldErrors,
            });
            return;
        }
        req.body = result.data;
        next();
    };
}
//# sourceMappingURL=validate.js.map