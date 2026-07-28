import { Post } from './post.js'

export interface Category {
    id: string
    name: string
    posts?: Post[]
}

export interface CreateCategoryInput {
    name: string
}

export interface UpdateCategoryInput {
    name?: string
}
