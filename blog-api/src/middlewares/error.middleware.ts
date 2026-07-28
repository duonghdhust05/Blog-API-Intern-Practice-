import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError.js';
import { Prisma } from '@prisma/client';
import logger from '../utils/logger.js';

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let customError = err;

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2002') {
            const target = (err.meta?.target as string[])?.join(', ') || 'field';
            customError = AppError.conflict(`Data already exists or is duplicated: ${target}`);
        }
        else if (err.code === 'P2025') {
            customError = AppError.notFound('Data not found in the system');
        }
    }
    if (err instanceof Prisma.PrismaClientValidationError) {
        customError = AppError.badRequest('Input data error');
    }
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        customError = AppError.conflict('Data already exists or is duplicated');
    }

    if (customError instanceof AppError) {
        res.status(customError.statusCode).json({
            success: false,
            error: customError.message
        });
        return;
    }

    logger.error(`Unhandled Error: ${err.message}`, { stack: err.stack });

    res.status(500).json({
        success: false,
        error: process.env.NODE_ENV === 'production'
            ? 'Internal Server Error'
            : err.message
    });
};
