import { z } from 'zod';

export const CreateCommentSchema = z.object({
    body: z.object({
        content: z.string().min(1, 'Comment content is required'),
        postId: z.string().min(1, 'Post ID is required'),
    })
});

export const UpdateCommentSchema = z.object({
    body: z.object({
        content: z.string().min(1, 'Comment content is required'),
    })
});
