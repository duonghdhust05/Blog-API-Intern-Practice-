import { User } from './user.js'
import { Category } from './category.js'
import { Tag } from './tag.js'
import { Comment } from './comment.js'

export interface Post {
    id: string
    title: string
    slug: string
    content: string
    published: boolean
    authorId: string
    categoryId?: string | null
    createdAt: Date
    updatedAt: Date

    author?: User
    category?: Category | null
    tags?: Tag[]
    comments?: Comment[]
}

export interface CreatePostInput {
    title: string
    slug?: string
    content: string
    published?: boolean
    authorId: string
    categoryId?: string
    tagIds?: string[]
}

export interface UpdatePostInput {
    title?: string
    slug?: string
    content?: string
    published?: boolean
    categoryId?: string | null
    tagIds?: string[]
}
