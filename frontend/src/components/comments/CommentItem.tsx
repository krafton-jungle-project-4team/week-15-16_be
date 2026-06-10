import type { SubmitEventHandler } from 'react'
import type { Comment } from '../../types/comment'
import { formatDateTime } from '../../utils/date'
import { Button } from '../common/Button'

type CommentItemProps = {
  comment: Comment
  canManage?: boolean
  isEditing?: boolean
  isSubmitting?: boolean
  onCancelEdit?: () => void
  onSubmitEdit?: SubmitEventHandler<HTMLFormElement>
  onEdit?: () => void
  onDelete?: () => void
}

export function CommentItem({
  comment,
  canManage = false,
  isEditing = false,
  isSubmitting = false,
  onCancelEdit,
  onSubmitEdit,
  onEdit,
  onDelete,
}: CommentItemProps) {
  return (
    <article className="commentItem">
      {isEditing ? (
        <form className="commentEditForm" onSubmit={onSubmitEdit}>
          <label className="fieldGroup">
            <span>답변 수정</span>
            <textarea
              name="content"
              defaultValue={comment.content}
              rows={4}
            />
          </label>
          <div className="formActions">
            <Button disabled={isSubmitting} variant="primary" type="submit">
              {isSubmitting ? '수정 중...' : '수정 완료'}
            </Button>
            <Button
              disabled={isSubmitting}
              onClick={onCancelEdit}
              variant="ghost"
            >
              취소
            </Button>
          </div>
        </form>
      ) : (
        <p className="commentContent">{comment.content}</p>
      )}

      <footer className="commentFooter">
        <span>{comment.author.nickname}</span>
        <span>{formatDateTime(comment.createdAt)}</span>
        {canManage && !isEditing ? (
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
