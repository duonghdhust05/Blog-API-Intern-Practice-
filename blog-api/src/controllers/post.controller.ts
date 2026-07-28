import { Request, Response } from 'express';
import { IPostService } from '../interfaces/IPostService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../errors/AppError.js';

export class PostController {
    constructor(private readonly postService: IPostService) { }

    getAll = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.postService.findAll(req.query);
        res.status(200).json({
            success: true,
            ...result
        });
    });

    getById = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.postService.findById(req.params.id as string);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    create = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        const result = await this.postService.create(req.body, req.user.userId);
        res.status(201).json({
            success: true,
            data: result
        });
    });

    update = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        const result = await this.postService.update(req.params.id as string, req.body, req.user.userId);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    delete = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        await this.postService.delete(req.params.id as string, req.user.userId);
        res.status(204).send();
    });
}
