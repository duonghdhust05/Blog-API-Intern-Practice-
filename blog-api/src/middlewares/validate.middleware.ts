import { Request, Response, NextFunction } from 'express';
import { ZodObject, ZodError } from 'zod';
import { AppError } from '../errors/AppError.js';

export const validate = (schema: ZodObject<any, any>) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params,
            });

            if (parsed.body) req.body = parsed.body;
            if (parsed.query) Object.defineProperty(req, 'query', { value: parsed.query, writable: true, configurable: true, enumerable: true });
            if (parsed.params) Object.defineProperty(req, 'params', { value: parsed.params, writable: true, configurable: true, enumerable: true });

            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const errorMessages = error.issues.map(err => `${err.path.join('.')}: ${err.message}`).join(', ');
                next(AppError.badRequest(`Validation failed: ${errorMessages}`));
            } else {
                next(error);
            }
        }
    };
};
