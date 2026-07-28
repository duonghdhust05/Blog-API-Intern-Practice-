import { Post } from './post.js'
import { Comment } from './comment.js'

export interface User {
    id: string
    email: string
    name: string
    password?: string
    createdAt: Date
    updatedAt: Date

    posts?: Post[]
    comments?: Comment[]
}

export interface CreateUserInput {
    email: string
    name: string
    password: string
}

export interface UpdateUserInput {
    email?: string
    name?: string
    password?: string
}
