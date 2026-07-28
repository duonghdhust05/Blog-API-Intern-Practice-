import { Request, Response } from 'express';
import { ITagService } from '../interfaces/ITagService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export class TagController {
    constructor(private readonly tagService: ITagService) {}

    getAll = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.tagService.findAll();
        res.status(200).json({
            success: true,
            data: result
        });
    });

    getById = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.tagService.findById(req.params.id as string);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    create = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.tagService.create(req.body);
        res.status(201).json({
            success: true,
            data: result
        });
    });

    update = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.tagService.update(req.params.id as string, req.body);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    delete = asyncHandler(async (req: Request, res: Response) => {
        await this.tagService.delete(req.params.id as string);
        res.status(204).send();
    });
}
