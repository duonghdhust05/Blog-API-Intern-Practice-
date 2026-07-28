import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller.js';
import { CategoryService } from '../services/category.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { CreateCategorySchema, UpdateCategorySchema } from '../schemas/category.schema.js';

const router = Router();

const categoryService = new CategoryService();
const categoryController = new CategoryController(categoryService);

router.get('/', categoryController.getAll);

router.get('/:id', categoryController.getById);

router.post('/', authenticate, validate(CreateCategorySchema), categoryController.create);

router.put('/:id', authenticate, validate(UpdateCategorySchema), categoryController.update);

router.delete('/:id', authenticate, categoryController.delete);

export default router;
