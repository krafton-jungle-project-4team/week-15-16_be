import { useState, type SubmitEventHandler } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../api/postsApi'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { PageHeader } from '../components/common/PageHeader'
import { PostForm } from '../components/posts/PostForm'
import { useAuth } from '../contexts/useAuth'
import { getErrorMessage } from '../utils/errorMessage'

function parseTagNames(tagText: string) {
  return tagText
    .split(',')
    .map((tagName) => tagName.trim())
    .filter(Boolean)
}

export function PostNewPage() {
  const navigate = useNavigate()
  const { accessToken, isAuthenticated } = useAuth()
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault()

    if (!isAuthenticated || !accessToken) {
      setErrorMessage('질문을 작성하려면 먼저 로그인해주세요.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const title = String(formData.get('title') ?? '').trim()
    const content = String(formData.get('content') ?? '').trim()
    const tagNames = parseTagNames(String(formData.get('tagNames') ?? ''))

    if (!title || !content) {
      setErrorMessage('제목과 본문을 모두 입력해주세요.')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMessage('')

      const createdPost = await createPost(
        {
          title,
          content,
          tagNames,
        },
        accessToken,
      )

      navigate(`/posts/${createdPost.id}`)
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          '질문을 등록하지 못했습니다. 잠시 후 다시 시도해주세요.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Ask Question"
        title="새 질문 작성"
        description="문제 상황, 재현 방법, 시도한 해결책을 적으면 답변자가 더 빠르게 맥락을 잡을 수 있습니다."
      />
      <ErrorMessage message={errorMessage} />
      <PostForm
        isSubmitting={isSubmitting}
        mode="create"
        onSubmit={handleSubmit}
      />
    </section>
  )
}
