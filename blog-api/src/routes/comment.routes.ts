import { Router } from 'express';
import { CommentController } from '../controllers/comment.controller.js';
import { CommentService } from '../services/comment.service.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { CreateCommentSchema, UpdateCommentSchema } from '../schemas/comment.schema.js';

const router = Router({ mergeParams: true });

const commentService = new CommentService();
const commentController = new CommentController(commentService);

router.get('/', commentController.getByPostId);

router.post('/', authenticate, (req, res, next) => {
    req.body.postId = req.params.postId;
    next();
}, validate(CreateCommentSchema), commentController.create);

export const commentActionRouter = Router();

commentActionRouter.put('/:id', authenticate, validate(UpdateCommentSchema), commentController.update);

commentActionRouter.delete('/:id', authenticate, commentController.delete);

export default router;
