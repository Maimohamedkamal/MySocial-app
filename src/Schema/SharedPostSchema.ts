import { TopComment } from "./BookMarks"
import { Like } from "./PostLikesSchema"

export interface Root {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  post: PostShares
}

export interface PostShares {
  _id: string
  body: string
  privacy: string
  user: User
  sharedPost: SharedPost
  likes: Like[]
  createdAt: string
  commentsCount: number
  topComment: TopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
}

export interface User {
  _id: string
  name: string
  username: string
  photo: string
  followersCount: number
  followingCount: number
  bookmarksCount: number
  id: string
}

export interface SharedPost {
  _id: string
  body: string
  image: string
  privacy: string
  user: User2
sharedPost?: SharedPost
  likes: Like[]
  createdAt: string
  commentsCount: number
  topComment: TopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
}

export interface User2 {
  _id: string
  name: string
  username: string
  photo: string
  followersCount: number
  followingCount: number
  bookmarksCount: number
  id: string
}
