import { Request, Response } from 'express';
import { IUserService } from '../interfaces/IUserService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../errors/AppError.js';

export class UserController {
    constructor(private readonly userService: IUserService) {}

    getProfile = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();
        
        const result = await this.userService.getProfile(req.user.userId);
        res.status(200).json({
            success: true,
            data: result
        });
    });

    updateProfile = asyncHandler(async (req: Request, res: Response) => {
        if (!req.user) throw AppError.unauthorized();

        const result = await this.userService.updateProfile(req.user.userId, req.body);
        res.status(200).json({
            success: true,
            data: result
        });
    });
}
