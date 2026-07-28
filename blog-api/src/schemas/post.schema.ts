import { z } from 'zod';

export const CreatePostSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required'),
        content: z.string().min(1, 'Content is required'),
        published: z.boolean().optional(),
        categoryId: z.string().optional(),
        tagIds: z.array(z.string()).optional(),
    })
});

export const UpdatePostSchema = z.object({
    body: z.object({
        title: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
        published: z.boolean().optional(),
        categoryId: z.string().nullable().optional(),
        tagIds: z.array(z.string()).optional(),
    }).refine(data => Object.keys(data).length > 0, {
        message: 'At least one field must be provided to update',
    })
});

export const PostQuerySchema = z.object({
    query: z.object({
        page: z.string().regex(/^\d+$/).transform(Number).optional(),
        limit: z.string().regex(/^\d+$/).transform(Number).optional(),
        search: z.string().optional(),
        categoryId: z.string().optional(),
        tagId: z.string().optional(),
        published: z.enum(['true', 'false']).transform(val => val === 'true').optional(),
    })
});
