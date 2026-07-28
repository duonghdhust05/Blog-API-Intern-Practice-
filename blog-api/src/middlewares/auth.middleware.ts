import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.js';
import { AppError } from '../errors/AppError.js';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw AppError.unauthorized('Please login to access');
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            throw AppError.unauthorized('Invalid token');
        }

        const payload = verifyToken(token);
        req.user = payload;
        next();
    } catch (error) {
        next(AppError.unauthorized('Token is invalid or has expired'));
    }
};

export const optionalAuthenticate = (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            if (token) {
                const payload = verifyToken(token);
                req.user = payload;
            }
        }
    } catch (error) {
    }
    next();
};
