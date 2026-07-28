import { Tag, CreateTagInput, UpdateTagInput } from '../types/tag.js';

export interface ITagService {
    findAll(): Promise<Tag[]>;
    findById(id: string): Promise<Tag>;
    create(input: CreateTagInput): Promise<Tag>;
    update(id: string, input: UpdateTagInput): Promise<Tag>;
    delete(id: string): Promise<void>;
}
