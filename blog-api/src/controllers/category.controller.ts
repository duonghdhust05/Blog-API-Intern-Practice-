import { Request, Response } from 'express';
import { ICategoryService } from '../interfaces/ICategoryService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export class CategoryController {
    constructor(private readonly categoryService: ICategoryService) {}

    getAll = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.categoryService.findAll();
        res.status(200).json({
            success: true,
            data: result
        });
    });

    getById = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.categoryService.findById(req.params.id as string);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    create = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.categoryService.create(req.body);
        res.status(201).json({
            success: true,
            data: result
        });
    });

    update = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.categoryService.update(req.params.id as string, req.body);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    delete = asyncHandler(async (req: Request, res: Response) => {
        await this.categoryService.delete(req.params.id as string);
        res.status(204).send();
    });
}
