import { ICategoryService } from '../interfaces/ICategoryService.js';
import { CreateCategoryInput, UpdateCategoryInput } from '../types/category.js';
import { AppError } from '../errors/AppError.js';
import prisma from '../config/database.js';

export class CategoryService implements ICategoryService {
    async findAll() {
        return await prisma.category.findMany({
            include: {
                _count: {
                    select: { posts: true }
                }
            }
        });
    }

    async findById(id: string) {
        const category = await prisma.category.findUnique({
            where: { id }
        });
        if (!category) throw AppError.notFound('Category not found');
        return category;
    }

    async create(input: CreateCategoryInput) {
        return await prisma.category.create({
            data: { name: input.name }
        });
    }

    async update(id: string, input: UpdateCategoryInput) {
        const category = await prisma.category.findUnique({ where: { id } });
        if (!category) throw AppError.notFound('Category not found');

        return await prisma.category.update({
            where: { id },
            data: { name: input.name! }
        });
    }

    async delete(id: string) {
        const category = await prisma.category.findUnique({ where: { id } });
        if (!category) throw AppError.notFound('Category not found');

        await prisma.category.delete({ where: { id } });
    }
}
