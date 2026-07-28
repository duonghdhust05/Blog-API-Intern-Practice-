import { Request, Response } from 'express';
import { IAuthService } from '../interfaces/IAuthService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export class AuthController {
    constructor(private readonly authService: IAuthService) {}

    register = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.authService.register(req.body);
        res.status(201).json({
            success: true,
            data: result
        });
    });

    login = asyncHandler(async (req: Request, res: Response) => {
        const result = await this.authService.login(req.body);
        res.status(200).json({
            success: true,
            data: result
        });
    });
}
