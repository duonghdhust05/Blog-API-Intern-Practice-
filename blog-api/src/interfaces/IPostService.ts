import { Post, CreatePostInput, UpdatePostInput } from '../types/post.js';
import { PaginatedResponse, PaginationInput } from '../types/common.js';

export interface PostQuery extends PaginationInput {
    search?: string;
    categoryId?: string;
    tagId?: string;
    published?: boolean;
}

export interface IPostService {
    findAll(query: PostQuery): Promise<PaginatedResponse<Post>>;
    findById(id: string): Promise<Post>;
    create(input: CreatePostInput, authorId: string): Promise<Post>;
    update(id: string, input: UpdatePostInput, authorId: string): Promise<Post>;
    delete(id: string, authorId: string): Promise<void>;
}
