import { Router } from 'express';
import { TagController } from '../controllers/tag.controller.js';
import { TagService } from '../services/tag.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { CreateTagSchema, UpdateTagSchema } from '../schemas/tag.schema.js';

const router = Router();

const tagService = new TagService();
const tagController = new TagController(tagService);

router.get('/', tagController.getAll);

router.get('/:id', tagController.getById);

router.post('/', authenticate, validate(CreateTagSchema), tagController.create);

router.put('/:id', authenticate, validate(UpdateTagSchema), tagController.update);

router.delete('/:id', authenticate, tagController.delete);

export default router;
