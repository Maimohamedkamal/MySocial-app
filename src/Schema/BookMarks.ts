import { SharedPost } from "./AllPostsSchema"
import { Like } from "./PostLikesSchema"

export interface BookMarks {
  success: boolean
  message: string
  data: Data
  meta: Meta
}

export interface Data {
  bookmarks: Bookmark[]
}

export interface Bookmark {
  _id: string
  body?: string
  image?: string
  privacy: string
  user: User
  sharedPost: SharedPost
  likes: Like[]
  createdAt: string
  commentsCount: number
  topComment?: TopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  bookmarked: boolean
}

export interface User {
  _id: string
  name: string
  username?: string
  photo: string
}

export interface TopComment {
  _id: string
  content: string
  image?: string
  commentCreator: CommentCreator
  post: string
  parentComment: string |null
  likes: Like[]
  createdAt: string
}

export interface CommentCreator {
  _id: string
  name: string
  username?: string
  photo: string
}

export interface Meta {
  pagination: Pagination
}

export interface Pagination {
  currentPage: number
  limit: number
  total: number
  numberOfPages: number
}
