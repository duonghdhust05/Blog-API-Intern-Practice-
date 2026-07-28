import { PrismaClient } from '@prisma/client';
import { IAuthService } from '../interfaces/IAuthService.js';
import { AuthResponse, LoginInput, RegisterInput } from '../types/auth.js';
import { AppError } from '../errors/AppError.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt.js';
import prisma from '../config/database.js';

export class AuthService implements IAuthService {
    async register(input: RegisterInput): Promise<AuthResponse> {

        const existingUser = await prisma.user.findUnique({
            where: { email: input.email }
        });

        if (existingUser) {
            throw AppError.conflict('Email already exists');
        }

        const hashedPassword = await hashPassword(input.password);

        const newUser = await prisma.user.create({
            data: {
                email: input.email,
                name: input.name,
                password: hashedPassword,
            }
        });

        const jwtPayload = { userId: newUser.id, email: newUser.email };
        const accessToken = generateAccessToken(jwtPayload);
        const refreshToken = generateRefreshToken(jwtPayload);

        const { password, ...userWithoutPassword } = newUser;

        return {
            user: userWithoutPassword,
            tokens: { accessToken, refreshToken }
        };
    }

    async login(input: LoginInput): Promise<AuthResponse> {
        const user = await prisma.user.findUnique({
            where: { email: input.email }
        });

        if (!user) {
            throw AppError.unauthorized('Email or password is not correct');
        }

        const isPasswordValid = await comparePassword(input.password, user.password);
        if (!isPasswordValid) {
            throw AppError.unauthorized('Email or password is not correct');
        }

        const jwtPayload = { userId: user.id, email: user.email };
        const accessToken = generateAccessToken(jwtPayload);
        const refreshToken = generateRefreshToken(jwtPayload);
        const { password, ...userWithoutPassword } = user;

        return {
            user: userWithoutPassword,
            tokens: { accessToken, refreshToken }
        };
    }
}
