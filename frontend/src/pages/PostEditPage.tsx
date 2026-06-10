import { useEffect, useState, type SubmitEventHandler } from 'react'
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { getPost, updatePost } from '../api/postsApi'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { PageHeader } from '../components/common/PageHeader'
import { PostForm } from '../components/posts/PostForm'
import { useAuth } from '../contexts/useAuth'
import type { Post } from '../types/post'
import { getErrorMessage } from '../utils/errorMessage'
import { parseTagNames } from '../utils/postForm'

export function PostEditPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { postId } = useParams()
  const { accessToken, isAuthenticated, isInitializing, user } = useAuth()
  const parsedPostId = Number(postId)
  const isValidPostId = Number.isInteger(parsedPostId) && parsedPostId > 0
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitErrorMessage, setSubmitErrorMessage] = useState('')

  useEffect(() => {
    if (!isValidPostId || isInitializing || !isAuthenticated) {
      return
    }

    let isCurrent = true

    async function fetchPost() {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const postResponse = await getPost(parsedPostId)

        if (!isCurrent) {
          return
        }

        setPost(postResponse)
      } catch (error) {
        if (!isCurrent) {
          return
        }

        setPost(null)
        setErrorMessage(
          getErrorMessage(
            error,
            '수정할 질문을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.',
          ),
        )
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    fetchPost()

    return () => {
      isCurrent = false
    }
  }, [isAuthenticated, isInitializing, isValidPostId, parsedPostId])

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault()

    if (!isAuthenticated || !accessToken) {
      setSubmitErrorMessage('질문을 수정하려면 먼저 로그인해주세요.')
      return
    }

    const formData = new FormData(event.currentTarget)
    const title = String(formData.get('title') ?? '').trim()
    const content = String(formData.get('content') ?? '').trim()
    const tagNames = parseTagNames(String(formData.get('tagNames') ?? ''))

    if (!title || !content) {
      setSubmitErrorMessage('제목과 본문을 모두 입력해주세요.')
      return
    }

    try {
      setIsSubmitting(true)
      setSubmitErrorMessage('')

      const updatedPost = await updatePost(
        parsedPostId,
        {
          title,
          content,
          tagNames,
        },
        accessToken,
      )

      navigate(`/posts/${updatedPost.id}`)
    } catch (error) {
      setSubmitErrorMessage(
        getErrorMessage(
          error,
          '질문을 수정하지 못했습니다. 잠시 후 다시 시도해주세요.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isValidPostId) {
    return (
      <section className="pageSection">
        <ErrorMessage message="올바르지 않은 게시글 주소입니다." />
        <EmptyState
          title="질문을 수정할 수 없습니다"
          description="주소를 확인하거나 질문 목록에서 다시 선택해주세요."
        />
        <div className="detailActions">
          <Link to="/posts" className="button button-secondary">
            목록으로
          </Link>
        </div>
      </section>
    )
  }

  if (isInitializing) {
    return (
      <section className="pageSection">
        <EmptyState
          title="로그인 상태를 확인하는 중입니다"
          description="질문 수정 권한을 확인하고 있습니다."
        />
      </section>
    )
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    )
  }

  if (isLoading) {
    return (
      <section className="pageSection">
        <EmptyState
          title="수정할 질문을 불러오는 중입니다"
          description="서버에서 기존 질문 내용을 확인하고 있습니다."
        />
      </section>
    )
  }

  if (errorMessage || !post) {
    return (
      <section className="pageSection">
        <ErrorMessage message={errorMessage} />
        <EmptyState
          title="질문을 수정할 수 없습니다"
          description="질문이 삭제되었거나 접근할 수 없는 상태입니다."
        />
        <div className="detailActions">
          <Link to="/posts" className="button button-secondary">
            목록으로
          </Link>
        </div>
      </section>
    )
  }

  if (user?.id !== post.author.id) {
    return (
      <section className="pageSection">
        <EmptyState
          title="질문을 수정할 수 없습니다"
          description="작성자 본인만 이 질문을 수정할 수 있습니다."
        />
        <div className="detailActions">
          <Link to={`/posts/${post.id}`} className="button button-secondary">
            상세로 돌아가기
          </Link>
          <Link to="/posts" className="button button-ghost">
            목록으로
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Edit Question"
        title="질문 수정"
        description="기존 질문의 제목, 본문, 태그를 다시 정리하는 화면입니다."
      />
      <ErrorMessage message={submitErrorMessage} />
      <PostForm
        mode="edit"
        defaultTitle={post.title}
        defaultContent={post.content}
        defaultTagText={post.tags.join(', ')}
        isSubmitting={isSubmitting}
        onCancel={() => navigate(`/posts/${post.id}`)}
        onSubmit={handleSubmit}
      />
    </section>
  )
}
