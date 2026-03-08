export interface PostLikes {
  success: boolean
  message: string
  data: Data
  meta: Meta
}

export interface Data {
  likes: Like[]
}

export interface Like {
  _id: string
  name: string
  photo: string
  followersCount: number
  followingCount: number
  bookmarksCount: number
  id: string
  username?: string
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
