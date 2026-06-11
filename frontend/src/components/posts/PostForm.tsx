import {
  useRef,
  useState,
  type KeyboardEventHandler,
  type SubmitEventHandler,
} from 'react'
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
  const contentHistoryRef = useRef<string[]>([defaultContent])
  const contentHistoryIndexRef = useRef(0)
  const [content, setContent] = useState(defaultContent)
  const submitLabel = mode === 'create' ? '질문 등록' : '수정 완료'
  const submittingLabel = mode === 'create' ? '등록 중...' : '수정 중...'

  const recordContentHistory = (nextContent: string) => {
    const currentIndex = contentHistoryIndexRef.current
    const currentHistory = contentHistoryRef.current

    if (currentHistory[currentIndex] === nextContent) {
      return
    }

    contentHistoryRef.current = [
      ...currentHistory.slice(0, currentIndex + 1),
      nextContent,
    ].slice(-100)
    contentHistoryIndexRef.current = contentHistoryRef.current.length - 1
  }

  const updateContent = (
    nextContent: string,
    selectionStart: number,
    selectionEnd: number,
  ) => {
    const textarea = contentTextareaRef.current

    recordContentHistory(nextContent)
    setContent(nextContent)

    requestAnimationFrame(() => {
      textarea?.focus()
      textarea?.setSelectionRange(selectionStart, selectionEnd)
    })
  }

  const toggleLinePrefix = (prefix: string, sampleText = '') => {
    const textarea = contentTextareaRef.current

    if (!textarea) {
      return
    }

    const currentContent = textarea.value
    const selectionStart = textarea.selectionStart
    const selectionEnd = textarea.selectionEnd
    const lineStart = currentContent.lastIndexOf('\n', selectionStart - 1) + 1
    const lineEndSearchIndex = currentContent.indexOf('\n', selectionEnd)
    const lineEnd =
      lineEndSearchIndex >= 0 ? lineEndSearchIndex : currentContent.length
    const selectedLines = currentContent.slice(lineStart, lineEnd)
    const isEmptySelection = selectedLines.length === 0
    const lines = isEmptySelection ? [sampleText] : selectedLines.split('\n')
    const shouldRemovePrefix = lines.every((line) => line.startsWith(prefix))
    const nextText = lines
      .map((line) =>
        shouldRemovePrefix ? line.slice(prefix.length) : `${prefix}${line}`,
      )
      .join('\n')
    const nextContent = `${currentContent.slice(0, lineStart)}${nextText}${currentContent.slice(lineEnd)}`
    const selectionOffset = shouldRemovePrefix ? -prefix.length : prefix.length
    const nextSelectionStart = isEmptySelection
      ? lineStart + prefix.length
      : Math.max(lineStart, selectionStart + selectionOffset)
    const nextSelectionEnd = isEmptySelection
      ? lineStart + nextText.length
      : Math.max(nextSelectionStart, selectionEnd + selectionOffset * lines.length)

    updateContent(nextContent, nextSelectionStart, nextSelectionEnd)
  }

  const toggleMarkdown = (before: string, after = '', sampleText = '') => {
    const textarea = contentTextareaRef.current

    if (!textarea) {
      return
    }

    const currentContent = textarea.value
    const selectionStart = textarea.selectionStart
    const selectionEnd = textarea.selectionEnd
    const selectedText =
      currentContent.slice(selectionStart, selectionEnd) || sampleText
    const beforeStart = selectionStart - before.length
    const afterEnd = selectionEnd + after.length
    const hasWrappingMarkers =
      beforeStart >= 0 &&
      currentContent.slice(beforeStart, selectionStart) === before &&
      currentContent.slice(selectionEnd, afterEnd) === after

    if (hasWrappingMarkers) {
      const nextContent = `${currentContent.slice(0, beforeStart)}${selectedText}${currentContent.slice(afterEnd)}`

      updateContent(
        nextContent,
        beforeStart,
        beforeStart + selectedText.length,
      )
      return
    }

    const selectedTextHasMarkers =
      selectedText.startsWith(before) &&
      selectedText.endsWith(after) &&
      selectedText.length >= before.length + after.length

    if (selectedTextHasMarkers) {
      const unwrappedText = selectedText.slice(
        before.length,
        selectedText.length - after.length,
      )

      const nextContent = `${currentContent.slice(0, selectionStart)}${unwrappedText}${currentContent.slice(selectionEnd)}`

      updateContent(
        nextContent,
        selectionStart,
        selectionStart + unwrappedText.length,
      )
      return
    }

    const nextText = `${before}${selectedText}${after}`
    const nextContent = `${currentContent.slice(0, selectionStart)}${nextText}${currentContent.slice(selectionEnd)}`
    const nextSelectionStart = selectionStart + before.length
    const nextSelectionEnd = nextSelectionStart + selectedText.length

    updateContent(nextContent, nextSelectionStart, nextSelectionEnd)
  }

  const handleContentChange = (nextContent: string) => {
    recordContentHistory(nextContent)
    setContent(nextContent)
  }

  const handleContentKeyDown: KeyboardEventHandler<HTMLTextAreaElement> = (
    event,
  ) => {
    const isUndoShortcut =
      (event.metaKey || event.ctrlKey) &&
      event.key.toLowerCase() === 'z' &&
      !event.shiftKey
    const isRedoShortcut =
      (event.metaKey || event.ctrlKey) &&
      event.key.toLowerCase() === 'z' &&
      event.shiftKey

    if (!isUndoShortcut && !isRedoShortcut) {
      return
    }

    event.preventDefault()

    const nextHistoryIndex = isUndoShortcut
      ? contentHistoryIndexRef.current - 1
      : contentHistoryIndexRef.current + 1
    const nextContent = contentHistoryRef.current[nextHistoryIndex]

    if (nextContent === undefined) {
      return
    }

    contentHistoryIndexRef.current = nextHistoryIndex
    setContent(nextContent)

    requestAnimationFrame(() => {
      const textarea = contentTextareaRef.current
      const cursorPosition = nextContent.length

      textarea?.focus()
      textarea?.setSelectionRange(cursorPosition, cursorPosition)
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
                onClick={() => toggleLinePrefix('# ', '제목')}
                title="제목"
                type="button"
              >
                H1
              </button>
              <button
                aria-label="굵게"
                className="markdownToolButton markdownToolButtonStrong"
                onClick={() => toggleMarkdown('**', '**', '강조할 내용')}
                title="굵게"
                type="button"
              >
                B
              </button>
              <button
                aria-label="기울임"
                className="markdownToolButton markdownToolButtonItalic"
                onClick={() => toggleMarkdown('*', '*', '기울일 내용')}
                title="기울임"
                type="button"
              >
                I
              </button>
              <button
                aria-label="인라인 코드"
                className="markdownToolButton"
                onClick={() => toggleMarkdown('`', '`', 'code')}
                title="인라인 코드"
                type="button"
              >
                {'</>'}
              </button>
              <button
                aria-label="코드 블록"
                className="markdownToolButton markdownToolButtonCodeBlock"
                onClick={() =>
                  toggleMarkdown('```ts\n', '\n```', 'const answer = true')
                }
                title="코드 블록"
                type="button"
              >
                Code
              </button>
              <button
                aria-label="목록"
                className="markdownToolButton markdownToolButtonList"
                onClick={() => toggleLinePrefix('- ', '목록 항목')}
                title="목록"
                type="button"
              >
                •
              </button>
            </div>
            <textarea
              ref={contentTextareaRef}
              name="content"
              onChange={(event) => handleContentChange(event.currentTarget.value)}
              onKeyDown={handleContentKeyDown}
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
