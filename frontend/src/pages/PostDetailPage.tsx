import { useEffect, useState, type SubmitEventHandler } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  createComment,
  deleteComment,
  getComments,
  updateComment,
} from '../api/commentsApi'
import { deletePost, getPost } from '../api/postsApi'
import { Button } from '../components/common/Button'
import { EmptyState } from '../components/common/EmptyState'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { CommentForm } from '../components/comments/CommentForm'
import { CommentList } from '../components/comments/CommentList'
import { PostMeta } from '../components/posts/PostMeta'
import { TagBadge } from '../components/posts/TagBadge'
import { useAuth } from '../contexts/useAuth'
import type { Comment } from '../types/comment'
import type { Post } from '../types/post'
import { getErrorMessage } from '../utils/errorMessage'

export function PostDetailPage() {
  const navigate = useNavigate()
  const { postId } = useParams()
  const { accessToken, isAuthenticated, user } = useAuth()
  const parsedPostId = Number(postId)
  const isValidPostId = Number.isInteger(parsedPostId) && parsedPostId > 0
  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDeletingPost, setIsDeletingPost] = useState(false)
  const [isSubmittingComment, setIsSubmittingComment] = useState(false)
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null)
  const [submittingCommentId, setSubmittingCommentId] = useState<number | null>(
    null,
  )
  const [errorMessage, setErrorMessage] = useState('')
  const [commentErrorMessage, setCommentErrorMessage] = useState('')
  const [commentManageErrorMessage, setCommentManageErrorMessage] =
    useState('')
  const [deleteErrorMessage, setDeleteErrorMessage] = useState('')

  useEffect(() => {
    if (!isValidPostId) {
      return
    }

    let isCurrent = true

    async function fetchPostDetail() {
      try {
        setIsLoading(true)
        setErrorMessage('')

        const [postResponse, commentsResponse] = await Promise.all([
          getPost(parsedPostId),
          getComments(parsedPostId),
        ])

        if (!isCurrent) {
          return
        }

        setPost(postResponse)
        setComments(commentsResponse)
      } catch (error) {
        if (!isCurrent) {
          return
        }

        setPost(null)
        setComments([])
        setErrorMessage(
          getErrorMessage(
            error,
            '질문 상세 정보를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.',
          ),
        )
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    fetchPostDetail()

    return () => {
      isCurrent = false
    }
  }, [isValidPostId, parsedPostId])

  const handleCommentSubmit: SubmitEventHandler<HTMLFormElement> = async (
    event,
  ) => {
    event.preventDefault()

    if (!isAuthenticated || !accessToken) {
      setCommentErrorMessage('답변을 작성하려면 먼저 로그인해주세요.')
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const content = String(formData.get('content') ?? '').trim()

    if (!content) {
      setCommentErrorMessage('답변 내용을 입력해주세요.')
      return
    }

    try {
      setIsSubmittingComment(true)
      setCommentErrorMessage('')
      setCommentManageErrorMessage('')

      const createdComment = await createComment(
        parsedPostId,
        { content },
        accessToken,
      )

      setComments((currentComments) => [...currentComments, createdComment])
      form.reset()
    } catch (error) {
      setCommentErrorMessage(
        getErrorMessage(
          error,
          '답변을 등록하지 못했습니다. 잠시 후 다시 시도해주세요.',
        ),
      )
    } finally {
      setIsSubmittingComment(false)
    }
  }

  const handleStartCommentEdit = (comment: Comment) => {
    setEditingCommentId(comment.id)
    setCommentManageErrorMessage('')
  }

  const handleCancelCommentEdit = () => {
    setEditingCommentId(null)
    setCommentManageErrorMessage('')
  }

  const handleSubmitCommentEdit =
    (comment: Comment): SubmitEventHandler<HTMLFormElement> =>
    async (event) => {
      event.preventDefault()

      if (!isAuthenticated || !accessToken) {
        setCommentManageErrorMessage('답변을 수정하려면 먼저 로그인해주세요.')
        return
      }

      const formData = new FormData(event.currentTarget)
      const content = String(formData.get('content') ?? '').trim()

      if (!content) {
        setCommentManageErrorMessage('수정할 답변 내용을 입력해주세요.')
        return
      }

      try {
        setSubmittingCommentId(comment.id)
        setCommentManageErrorMessage('')

        const updatedComment = await updateComment(
          comment.id,
          { content },
          accessToken,
        )

        setComments((currentComments) =>
          currentComments.map((currentComment) =>
            currentComment.id === updatedComment.id
              ? updatedComment
              : currentComment,
          ),
        )
        setEditingCommentId(null)
      } catch (error) {
        setCommentManageErrorMessage(
          getErrorMessage(
            error,
            '답변을 수정하지 못했습니다. 잠시 후 다시 시도해주세요.',
          ),
        )
      } finally {
        setSubmittingCommentId(null)
      }
    }

  const handleDeleteComment = async (comment: Comment) => {
    if (!isAuthenticated || !accessToken) {
      setCommentManageErrorMessage('답변을 삭제하려면 먼저 로그인해주세요.')
      return
    }

    const shouldDelete = window.confirm('이 답변을 삭제하시겠습니까?')

    if (!shouldDelete) {
      return
    }

    try {
      setSubmittingCommentId(comment.id)
      setCommentManageErrorMessage('')

      await deleteComment(comment.id, accessToken)
      setComments((currentComments) =>
        currentComments.filter(
          (currentComment) => currentComment.id !== comment.id,
        ),
      )

      if (editingCommentId === comment.id) {
        setEditingCommentId(null)
      }
    } catch (error) {
      setCommentManageErrorMessage(
        getErrorMessage(
          error,
          '답변을 삭제하지 못했습니다. 잠시 후 다시 시도해주세요.',
        ),
      )
    } finally {
      setSubmittingCommentId(null)
    }
  }

  const handleDeletePost = async () => {
    if (!post) {
      return
    }

    if (!isAuthenticated || !accessToken) {
      setDeleteErrorMessage('질문을 삭제하려면 먼저 로그인해주세요.')
      return
    }

    const shouldDelete = window.confirm('이 질문을 삭제하시겠습니까?')

    if (!shouldDelete) {
      return
    }

    try {
      setIsDeletingPost(true)
      setDeleteErrorMessage('')

      await deletePost(post.id, accessToken)
      navigate('/posts')
    } catch (error) {
      setDeleteErrorMessage(
        getErrorMessage(
          error,
          '질문을 삭제하지 못했습니다. 잠시 후 다시 시도해주세요.',
        ),
      )
    } finally {
      setIsDeletingPost(false)
    }
  }

  if (!isValidPostId) {
    return (
      <section className="pageSection">
        <ErrorMessage message="올바르지 않은 게시글 주소입니다." />
        <EmptyState
          title="질문을 표시할 수 없습니다"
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

  if (isLoading) {
    return (
      <section className="pageSection">
        <EmptyState
          title="질문을 불러오는 중입니다"
          description="서버에서 질문 본문과 답변을 확인하고 있습니다."
        />
      </section>
    )
  }

  if (errorMessage || !post) {
    return (
      <section className="pageSection">
        <ErrorMessage message={errorMessage} />
        <EmptyState
          title="질문을 표시할 수 없습니다"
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

  const canManagePost = user?.id === post.author.id
  const canManageComment = (comment: Comment) => user?.id === comment.author.id

  return (
    <section className="pageSection">
      <article className="questionDetail">
        <div className="questionHeader">
          <p className="eyebrow">Question Detail</p>
          <h1>{post.title}</h1>
          <PostMeta
            author={post.author.nickname}
            createdAt={post.createdAt}
            commentCount={comments.length}
          />
        </div>

        <div className="tagList" aria-label="기술 태그">
          {post.tags.map((tag) => (
            <TagBadge key={tag} name={tag} />
          ))}
        </div>

        <div className="questionBody">
          {post.content.split('\n').map((line, index) =>
            line ? <p key={index}>{line}</p> : <br key={index} />,
          )}
        </div>

        {canManagePost ? (
          <div className="detailActions">
            <Link
              to={`/posts/${post.id}/edit`}
              className="button button-secondary"
            >
              수정
            </Link>
            <Button
              disabled={isDeletingPost}
              onClick={handleDeletePost}
              variant="danger"
            >
              {isDeletingPost ? '삭제 중...' : '삭제'}
            </Button>
          </div>
        ) : null}
        <ErrorMessage message={deleteErrorMessage} />
      </article>

      <section className="answersSection" aria-labelledby="answers-title">
        <div className="sectionTitleRow">
          <h2 id="answers-title">답변 {comments.length}개</h2>
          <p>해결 과정과 참고한 근거를 함께 남겨주세요.</p>
        </div>

        <CommentForm
          isSubmitting={isSubmittingComment}
          onSubmit={handleCommentSubmit}
          submitLabel={isSubmittingComment ? '등록 중...' : '답변 등록'}
        />
        <ErrorMessage message={commentErrorMessage} />
        <ErrorMessage message={commentManageErrorMessage} />
        <CommentList
          canManageComment={canManageComment}
          comments={comments}
          editingCommentId={editingCommentId}
          onCancelEdit={handleCancelCommentEdit}
          onDeleteComment={handleDeleteComment}
          onStartEdit={handleStartCommentEdit}
          onSubmitEdit={handleSubmitCommentEdit}
          submittingCommentId={submittingCommentId}
        />
      </section>
    </section>
  )
}
