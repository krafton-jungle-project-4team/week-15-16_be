import { formatDateTime } from '../../utils/date'

type PostMetaProps = {
  author: string
  createdAt: string
  commentCount?: number
}

export function PostMeta({ author, createdAt, commentCount }: PostMetaProps) {
  return (
    <div className="postMeta" aria-label="게시글 정보">
      <span>{author}</span>
      <span>{formatDateTime(createdAt)}</span>
      {commentCount !== undefined ? (
        <span className="commentCountBadge" aria-label={`댓글 ${commentCount}개`}>
          <svg
            aria-hidden="true"
            fill="none"
            height="16"
            viewBox="0 0 24 24"
            width="16"
          >
            <path
              d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5a8.5 8.5 0 0 1 17 0Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
          <span>{commentCount}</span>
        </span>
      ) : null}
    </div>
  )
}
