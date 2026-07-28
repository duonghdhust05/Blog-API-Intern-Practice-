import { User } from './user.js'
import { Post } from './post.js'

export interface Comment {
    id: string
    content: string
    postId: string
    authorId: string
    createdAt: Date

    post?: Post
    author?: User
}

export interface CreateCommentInput {
    content: string
    postId: string
    authorId: string
}

export interface UpdateCommentInput {
    content?: string
}
