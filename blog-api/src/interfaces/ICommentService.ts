import { Comment, CreateCommentInput, UpdateCommentInput } from '../types/comment.js';
import { PaginatedResponse, PaginationInput } from '../types/common.js';

export interface ICommentService {
    findByPostId(postId: string, query: PaginationInput): Promise<PaginatedResponse<Comment>>;
    create(input: CreateCommentInput, authorId: string): Promise<Comment>;
    update(id: string, input: UpdateCommentInput, authorId: string): Promise<Comment>;
    delete(id: string, authorId: string): Promise<void>;
}
