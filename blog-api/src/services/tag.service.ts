import { ITagService } from '../interfaces/ITagService.js';
import { CreateTagInput, UpdateTagInput } from '../types/tag.js';
import { AppError } from '../errors/AppError.js';
import prisma from '../config/database.js';

export class TagService implements ITagService {
    async findAll() {
        return await prisma.tag.findMany({
            include: {
                _count: {
                    select: { posts: true }
                }
            }
        });
    }

    async findById(id: string) {
        const tag = await prisma.tag.findUnique({
            where: { id }
        });
        if (!tag) throw AppError.notFound('Tag not found');
        return tag;
    }

    async create(input: CreateTagInput) {
        return await prisma.tag.create({
            data: { name: input.name }
        });
    }

    async update(id: string, input: UpdateTagInput) {
        const tag = await prisma.tag.findUnique({ where: { id } });
        if (!tag) throw AppError.notFound('Tag not found');

        return await prisma.tag.update({
            where: { id },
            data: { name: input.name! }
        });
    }

    async delete(id: string) {
        const tag = await prisma.tag.findUnique({ where: { id } });
        if (!tag) throw AppError.notFound('Tag not found');

        await prisma.tag.delete({ where: { id } });
    }
}
