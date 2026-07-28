import { Post } from './post.js'

export interface Tag {
    id: string
    name: string
    posts?: Post[]
}

export interface CreateTagInput {
    name: string
}

export interface UpdateTagInput {
    name?: string
}
