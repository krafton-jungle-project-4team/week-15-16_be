import type { SubmitEventHandler } from 'react'
import { Button } from '../common/Button'

type PostFormMode = 'create' | 'edit'

type PostFormProps = {
  mode: PostFormMode
  defaultTitle?: string
  defaultContent?: string
  defaultTagText?: string
  isSubmitting?: boolean
  onCancel?: () => void
  onSubmit?: SubmitEventHandler<HTMLFormElement>
}

export function PostForm({
  mode,
  defaultTitle = '',
  defaultContent = '',
  defaultTagText = '',
  isSubmitting = false,
  onCancel,
  onSubmit,
}: PostFormProps) {
  const submitLabel = mode === 'create' ? '질문 등록' : '수정 완료'
  const submittingLabel = mode === 'create' ? '등록 중...' : '수정 중...'

  return (
    <form className="postForm" onSubmit={onSubmit}>
      <label className="fieldGroup">
        <span>제목</span>
        <input
          name="title"
          defaultValue={defaultTitle}
          placeholder="예: TypeORM relation 조회에서 태그가 비어있습니다"
        />
      </label>

      <label className="fieldGroup">
        <span>본문</span>
        <textarea
          name="content"
          defaultValue={defaultContent}
          rows={12}
          placeholder="문제 상황, 시도한 방법, 에러 메시지, 기대한 결과를 적어주세요."
        />
      </label>

      <label className="fieldGroup">
        <span>태그</span>
        <input
          name="tagNames"
          defaultValue={defaultTagText}
          placeholder="react, nestjs, jwt"
        />
        <small>쉼표로 구분한 값을 직접 tagNames 배열로 변환해서 요청하세요.</small>
      </label>

      <div className="formActions">
        <Button disabled={isSubmitting} variant="primary" type="submit">
          {isSubmitting ? submittingLabel : submitLabel}
        </Button>
        <Button
          disabled={isSubmitting}
          onClick={onCancel}
          type="button"
          variant="ghost"
        >
          취소
        </Button>
      </div>
    </form>
  )
}
