import type { SubmitEventHandler } from 'react'
import { Button } from '../common/Button'

type CommentFormProps = {
  defaultContent?: string
  isSubmitting?: boolean
  submitLabel?: string
  onSubmit?: SubmitEventHandler<HTMLFormElement>
}

export function CommentForm({
  defaultContent = '',
  isSubmitting = false,
  submitLabel = '답변 등록',
  onSubmit,
}: CommentFormProps) {
  return (
    <form className="commentForm" onSubmit={onSubmit}>
      <label className="fieldGroup">
        <span>답변 작성</span>
        <textarea
          name="content"
          defaultValue={defaultContent}
          rows={5}
          placeholder="원인 분석, 해결 방법, 참고 링크를 함께 남겨주세요."
        />
      </label>

      <div className="formActions">
        <Button disabled={isSubmitting} variant="primary" type="submit">
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
