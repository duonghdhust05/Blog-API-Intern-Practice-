import { Category, CreateCategoryInput, UpdateCategoryInput } from '../types/category.js';

export interface ICategoryService {
    findAll(): Promise<Category[]>;
    findById(id: string): Promise<Category>;
    create(input: CreateCategoryInput): Promise<Category>;
    update(id: string, input: UpdateCategoryInput): Promise<Category>;
    delete(id: string): Promise<void>;
}
