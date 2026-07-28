import { IPostService, PostQuery } from '../interfaces/IPostService.js';
import { CreatePostInput, UpdatePostInput } from '../types/post.js';
import { AppError } from '../errors/AppError.js';
import { generateSlug } from '../utils/slugify.js';
import { getPagination, formatPaginatedResponse } from '../utils/pagination.js';
import prisma from '../config/database.js';
import { Prisma } from '@prisma/client';

export class PostService implements IPostService {
    async findAll(query: PostQuery) {
        const { skip, take, page, limit } = getPagination(query);

        const whereCondition: Prisma.PostWhereInput = {};

        if (query.search) {
            whereCondition.OR = [
                { title: { contains: query.search, mode: 'insensitive' } },
                { content: { contains: query.search, mode: 'insensitive' } }
            ];
        }
        if (query.categoryId) {
            whereCondition.categoryId = query.categoryId;
        }
        if (query.tagId) {
            whereCondition.tags = {
                some: { id: query.tagId }
            };
        }
        if (query.published !== undefined) {
            whereCondition.published = query.published;
        }

        const [total, posts] = await Promise.all([
            prisma.post.count({ where: whereCondition }),
            prisma.post.findMany({
                where: whereCondition,
                skip,
                take,
                orderBy: { createdAt: 'desc' },
                include: {
                    author: { select: { id: true, name: true, email: true, createdAt: true, updatedAt: true } },
                    category: true,
                    tags: true,
                    _count: { select: { comments: true } }
                }
            })
        ]);

        return formatPaginatedResponse(posts, total, page, limit);
    }

    async findById(id: string) {
        const post = await prisma.post.findUnique({
            where: { id },
            include: {
                author: { select: { id: true, name: true, email: true, createdAt: true, updatedAt: true } },
                category: true,
                tags: true,
                comments: {
                    include: { author: { select: { id: true, name: true, email: true, createdAt: true, updatedAt: true } } },
                    orderBy: { createdAt: 'desc' }
                }
            }
        });

        if (!post) throw AppError.notFound('Post not found');
        return post;
    }

    async create(input: CreatePostInput, authorId: string) {
        const slug = input.slug || generateSlug(input.title) + '-' + Math.floor(Math.random() * 10000);

        return await prisma.post.create({
            data: {
                title: input.title,
                content: input.content,
                slug,
                published: input.published ?? false,
                authorId,
                categoryId: input.categoryId,
                tags: input.tagIds ? {
                    connect: input.tagIds.map(id => ({ id }))
                } : undefined
            },
            include: { tags: true, category: true }
        });
    }

    async update(id: string, input: UpdatePostInput, authorId: string) {
        const post = await prisma.post.findUnique({ where: { id } });
        if (!post) throw AppError.notFound('Post not found');
        if (post.authorId !== authorId) throw AppError.forbidden('You do not have permission to edit this post');

        const tagsUpdate = input.tagIds ? {
            set: [],
            connect: input.tagIds.map(tagId => ({ id: tagId }))
        } : undefined;

        let slug = undefined;
        if (input.title) {
            slug = input.slug || generateSlug(input.title) + '-' + Math.floor(Math.random() * 10000);
        }

        return await prisma.post.update({
            where: { id },
            data: {
                title: input.title,
                content: input.content,
                slug,
                published: input.published,
                categoryId: input.categoryId,
                tags: tagsUpdate
            },
            include: { tags: true, category: true }
        });
    }

    async delete(id: string, authorId: string) {
        const post = await prisma.post.findUnique({ where: { id } });
        if (!post) throw AppError.notFound('Post not found');
        if (post.authorId !== authorId) throw AppError.forbidden('You do not have permission to delete this post');

        await prisma.post.delete({ where: { id } });
    }
}
