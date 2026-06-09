import type { Comment } from '../../types/comment'
import { EmptyState } from '../common/EmptyState'
import { CommentItem } from './CommentItem'

type CommentListProps = {
  comments: Comment[]
  canManageComment?: (comment: Comment) => boolean
}

export function CommentList({
  comments,
  canManageComment,
}: CommentListProps) {
  if (comments.length === 0) {
    return (
      <EmptyState
        title="아직 답변이 없습니다"
        description="문제를 해결한 경험이 있다면 첫 답변을 남겨보세요."
      />
    )
  }

  return (
    <div className="commentList">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          canManage={canManageComment?.(comment)}
        />
      ))}
    </div>
  )
}
