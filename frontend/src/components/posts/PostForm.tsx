import { useRef, useState, type SubmitEventHandler } from 'react'
import { Button } from '../common/Button'
import { MarkdownContent } from './MarkdownContent'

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
  const contentTextareaRef = useRef<HTMLTextAreaElement>(null)
  const [content, setContent] = useState(defaultContent)
  const submitLabel = mode === 'create' ? '질문 등록' : '수정 완료'
  const submittingLabel = mode === 'create' ? '등록 중...' : '수정 중...'

  const insertMarkdown = (before: string, after = '', sampleText = '') => {
    const textarea = contentTextareaRef.current

    if (!textarea) {
      return
    }

    const selectionStart = textarea.selectionStart
    const selectionEnd = textarea.selectionEnd
    const selectedText = content.slice(selectionStart, selectionEnd) || sampleText
    const nextContent = `${content.slice(0, selectionStart)}${before}${selectedText}${after}${content.slice(selectionEnd)}`
    const cursorStart = selectionStart + before.length
    const cursorEnd = cursorStart + selectedText.length

    setContent(nextContent)

    requestAnimationFrame(() => {
      textarea.focus()
      textarea.setSelectionRange(cursorStart, cursorEnd)
    })
  }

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
        <div className="markdownEditor">
          <div className="markdownEditorInput">
            <div className="markdownToolbar" aria-label="본문 서식 도구">
              <button
                aria-label="제목"
                className="markdownToolButton markdownToolButtonHeading"
                onClick={() => insertMarkdown('# ', '', '제목')}
                title="제목"
                type="button"
              >
                H1
              </button>
              <button
                aria-label="굵게"
                className="markdownToolButton markdownToolButtonStrong"
                onClick={() => insertMarkdown('**', '**', '강조할 내용')}
                title="굵게"
                type="button"
              >
                B
              </button>
              <button
                aria-label="기울임"
                className="markdownToolButton markdownToolButtonItalic"
                onClick={() => insertMarkdown('*', '*', '기울일 내용')}
                title="기울임"
                type="button"
              >
                I
              </button>
              <button
                aria-label="인라인 코드"
                className="markdownToolButton"
                onClick={() => insertMarkdown('`', '`', 'code')}
                title="인라인 코드"
                type="button"
              >
                {'</>'}
              </button>
              <button
                aria-label="코드 블록"
                className="markdownToolButton markdownToolButtonCodeBlock"
                onClick={() =>
                  insertMarkdown('```ts\n', '\n```', 'const answer = true')
                }
                title="코드 블록"
                type="button"
              >
                Code
              </button>
              <button
                aria-label="목록"
                className="markdownToolButton markdownToolButtonList"
                onClick={() => insertMarkdown('- ', '', '목록 항목')}
                title="목록"
                type="button"
              >
                •
              </button>
            </div>
            <textarea
              ref={contentTextareaRef}
              name="content"
              onChange={(event) => setContent(event.currentTarget.value)}
              rows={12}
              value={content}
              placeholder="문제 상황, 시도한 방법, 에러 메시지, 기대한 결과를 적어주세요."
            />
          </div>
          <section className="markdownPreview" aria-label="본문 미리보기">
            <div className="markdownPreviewHeader">미리보기</div>
            {content.trim() ? (
              <MarkdownContent content={content} />
            ) : (
              <p className="markdownPreviewEmpty">
                Markdown으로 작성한 본문이 여기에 바로 표시됩니다.
              </p>
            )}
          </section>
        </div>
        <small>Markdown 문법으로 제목, 목록, 코드, 표를 정리할 수 있습니다.</small>
      </label>

      <label className="fieldGroup">
        <span>태그</span>
        <input
          name="tagNames"
          defaultValue={defaultTagText}
          placeholder="react, nestjs, jwt"
        />
        <small>태그는 쉼표로 구분해 입력해주세요.</small>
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
