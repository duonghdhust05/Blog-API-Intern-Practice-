import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';
import { UserService } from '../services/user.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { UpdateProfileSchema } from '../schemas/user.schema.js';

const router = Router();

const userService = new UserService();
const userController = new UserController(userService);

router.use(authenticate);

router.get('/me', userController.getProfile);

router.put('/me', validate(UpdateProfileSchema), userController.updateProfile);

export default router;
