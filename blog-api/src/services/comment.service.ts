import { ICommentService } from '../interfaces/ICommentService.js';
import { CreateCommentInput, UpdateCommentInput } from '../types/comment.js';
import { PaginationInput } from '../types/common.js';
import { AppError } from '../errors/AppError.js';
import { getPagination, formatPaginatedResponse } from '../utils/pagination.js';
import prisma from '../config/database.js';

export class CommentService implements ICommentService {
    async findByPostId(postId: string, query: PaginationInput) {
        const post = await prisma.post.findUnique({ where: { id: postId } });
        if (!post) throw AppError.notFound('Post not found');

        const { skip, take, page, limit } = getPagination(query);

        const [total, comments] = await Promise.all([
            prisma.comment.count({ where: { postId } }),
            prisma.comment.findMany({
                where: { postId },
                skip,
                take,
                orderBy: { createdAt: 'desc' },
                include: {
                    author: { select: { id: true, name: true, email: true, createdAt: true, updatedAt: true } }
                }
            })
        ]);

        return formatPaginatedResponse(comments, total, page, limit);
    }

    async create(input: CreateCommentInput, authorId: string) {
        const post = await prisma.post.findUnique({ where: { id: input.postId } });
        if (!post) throw AppError.notFound('Post not found');

        return await prisma.comment.create({
            data: {
                content: input.content,
                postId: input.postId,
                authorId
            },
            include: {
                author: { select: { id: true, name: true, email: true, createdAt: true, updatedAt: true } }
            }
        });
    }

    async update(id: string, input: UpdateCommentInput, authorId: string) {
        const comment = await prisma.comment.findUnique({ where: { id } });
        if (!comment) throw AppError.notFound('Comment not found');
        if (comment.authorId !== authorId) throw AppError.forbidden('You do not have permission to edit this comment');

        return await prisma.comment.update({
            where: { id },
            data: { content: input.content! },
            include: {
                author: { select: { id: true, name: true, email: true, createdAt: true, updatedAt: true } }
            }
        });
    }

    async delete(id: string, authorId: string) {
        const comment = await prisma.comment.findUnique({ where: { id } });
        if (!comment) throw AppError.notFound('Comment not found');
        if (comment.authorId !== authorId) throw AppError.forbidden('You do not have permission to delete this comment');

        await prisma.comment.delete({ where: { id } });
    }
}
