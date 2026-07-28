import { Request, Response } from 'express';
import { ICommentService } from '../interfaces/ICommentService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../errors/AppError.js';

export class CommentController {
    constructor(private readonly commentService: ICommentService) {}

    getByPostId = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.commentService.findByPostId(req.params.postId as string, req.query);
        res.status(200).json({
            success: true,
            ...result // contains data and meta
        });
    });

    create = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        const result = await this.commentService.create(req.body, req.user.userId);
        res.status(201).json({
            success: true,
            data: result
        });
    });

    update = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        const result = await this.commentService.update(req.params.id as string, req.body, req.user.userId);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    delete = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        await this.commentService.delete(req.params.id as string, req.user.userId);
        res.status(204).send();
    });
}
