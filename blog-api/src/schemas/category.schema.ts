import { z } from 'zod';

export const CreateCategorySchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Category name is required'),
    })
});

export const UpdateCategorySchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Category name is required'),
    })
});
