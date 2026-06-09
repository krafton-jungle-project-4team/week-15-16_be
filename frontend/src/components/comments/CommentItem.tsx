import type { Comment } from '../../types/comment'
import { Button } from '../common/Button'

type CommentItemProps = {
  comment: Comment
  canManage?: boolean
  onEdit?: () => void
  onDelete?: () => void
}

export function CommentItem({
  comment,
  canManage = false,
  onEdit,
  onDelete,
}: CommentItemProps) {
  return (
    <article className="commentItem">
      <p className="commentContent">{comment.content}</p>

      <footer className="commentFooter">
        <span>{comment.author.nickname}</span>
        <span>{comment.createdAt}</span>
        {canManage ? (
          <span className="commentActions">
            <Button variant="ghost" onClick={onEdit}>
              수정
            </Button>
            <Button variant="danger" onClick={onDelete}>
              삭제
            </Button>
          </span>
        ) : null}
      </footer>
    </article>
  )
}
