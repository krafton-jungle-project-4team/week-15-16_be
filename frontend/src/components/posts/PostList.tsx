import type { Post } from '../../types/post'
import { EmptyState } from '../common/EmptyState'
import { PostCard } from './PostCard'

type PostListItem = {
  post: Post
  commentCount?: number
}

type PostListProps = {
  items: PostListItem[]
}

export function PostList({ items }: PostListProps) {
  if (items.length === 0) {
    return (
      <EmptyState
        title="아직 질문이 없습니다"
        description="첫 번째 트러블슈팅 질문을 작성해보세요."
      />
    )
  }

  return (
    <div className="postList">
      {items.map(({ post, commentCount }) => (
        <PostCard key={post.id} post={post} commentCount={commentCount} />
      ))}
    </div>
  )
}
