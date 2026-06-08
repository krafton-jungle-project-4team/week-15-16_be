export type CommentAuthor = {
  id: number
  nickname: string
}

export type Comment = {
  id: number
  content: string
  author: CommentAuthor
  postId: number
  createdAt: string
  updatedAt: string
}

export type CommentFormValues = {
  content: string
}
