import { Router } from 'express';
import { PostController } from '../controllers/post.controller.js';
import { PostService } from '../services/post.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { CreatePostSchema, UpdatePostSchema, PostQuerySchema } from '../schemas/post.schema.js';
import commentRoutes from './comment.routes.js';

const router = Router();

const postService = new PostService();
const postController = new PostController(postService);

router.use('/:postId/comments', commentRoutes);

router.get('/', validate(PostQuerySchema), postController.getAll);

router.get('/:id', postController.getById);

router.post('/', authenticate, validate(CreatePostSchema), postController.create);

router.put('/:id', authenticate, validate(UpdatePostSchema), postController.update);

router.delete('/:id', authenticate, postController.delete);

export default router;
