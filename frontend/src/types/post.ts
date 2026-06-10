export type PostAuthor = {
  id: number
  nickname: string
}

export type Post = {
  id: number
  title: string
  content: string
  author: PostAuthor
  tags: string[]
  commentCount: number
  createdAt: string
  updatedAt: string
}

export type PostSearchBy = 'title' | 'content' | 'all'

export type PostsQuery = {
  page?: number
  limit?: number
  search?: string
  searchBy?: PostSearchBy
  tag?: string
}

export type PageMeta = {
  page: number
  limit: number
  totalItems: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export type PaginatedPosts = {
  items: Post[]
  meta: PageMeta
}

export type PostFormValues = {
  title: string
  content: string
  tagNames: string[]
}
