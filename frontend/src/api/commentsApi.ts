import type { DeleteResponse } from '../types/api'
import type { Comment, CommentFormValues } from '../types/comment'
import { apiRequest } from './client'

export function getComments(postId: number) {
  return apiRequest<Comment[]>(`/posts/${postId}/comments`)
}

export function createComment(
  postId: number,
  body: CommentFormValues,
  accessToken: string,
) {
  return apiRequest<Comment>(`/posts/${postId}/comments`, {
    accessToken,
    method: 'POST',
    body,
  })
}

export function updateComment(
  commentId: number,
  body: CommentFormValues,
  accessToken: string,
) {
  return apiRequest<Comment>(`/comments/${commentId}`, {
    accessToken,
    method: 'PUT',
    body,
  })
}

export function deleteComment(commentId: number, accessToken: string) {
  return apiRequest<DeleteResponse>(`/comments/${commentId}`, {
    accessToken,
    method: 'DELETE',
  })
}
