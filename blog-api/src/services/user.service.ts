import { IUserService } from '../interfaces/IUserService.js';
import { UpdateUserInput } from '../types/user.js';
import { AppError } from '../errors/AppError.js';
import prisma from '../config/database.js';

export class UserService implements IUserService {
    async getProfile(userId: string) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                _count: {
                    select: { posts: true, comments: true }
                }
            }
        });

        if (!user) {
            throw AppError.notFound('User not found');
        }

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async updateProfile(userId: string, input: UpdateUserInput) {
        if (input.email) {
            const existingUser = await prisma.user.findFirst({
                where: {
                    email: input.email,
                    id: { not: userId }
                }
            });

            if (existingUser) {
                throw AppError.conflict('Email already exists');
            }
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                name: input.name,
                email: input.email,
            }
        });

        const { password, ...userWithoutPassword } = updatedUser;
        return userWithoutPassword;
    }
}
