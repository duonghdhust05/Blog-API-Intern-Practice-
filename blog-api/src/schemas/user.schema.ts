import { z } from 'zod';

export const UpdateProfileSchema = z.object({
    body: z.object({
        name: z.string().min(1).optional(),
        email: z.string().email().optional(),
    }).refine(data => Object.keys(data).length > 0, {
        message: 'At least one field must be provided to update',
    })
});
