import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { AuthService } from '../services/auth.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { RegisterSchema, LoginSchema } from '../schemas/auth.schema.js';

const router = Router();

const authService = new AuthService();
const authController = new AuthController(authService);

router.post('/register', validate(RegisterSchema), authController.register);

router.post('/login', validate(LoginSchema), authController.login);

export default router;
