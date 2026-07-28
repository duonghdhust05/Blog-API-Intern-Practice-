import { z } from 'zod';

export const CreateTagSchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Tag name is required'),
    })
});

export const UpdateTagSchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Tag name is required'),
    })
});
