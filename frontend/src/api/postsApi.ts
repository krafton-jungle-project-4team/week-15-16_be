import type { DeleteResponse } from '../types/api'
import type {
  PaginatedPosts,
  Post,
  PostFormValues,
  PostsQuery,
} from '../types/post'
import { apiRequest } from './client'

export function getPosts(query: PostsQuery = {}) {
  return apiRequest<PaginatedPosts>('/posts', {
    query,
  })
}

export function getPost(postId: number) {
  return apiRequest<Post>(`/posts/${postId}`)
}

export function createPost(body: PostFormValues, accessToken: string) {
  return apiRequest<Post>('/posts', {
    accessToken,
    method: 'POST',
    body,
  })
}

export function updatePost(
  postId: number,
  body: Partial<PostFormValues>,
  accessToken: string,
) {
  return apiRequest<Post>(`/posts/${postId}`, {
    accessToken,
    method: 'PATCH',
    body,
  })
}

export function deletePost(postId: number, accessToken: string) {
  return apiRequest<DeleteResponse>(`/posts/${postId}`, {
    accessToken,
    method: 'DELETE',
  })
}
