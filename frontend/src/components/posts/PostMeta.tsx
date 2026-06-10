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
      {commentCount !== undefined ? <span>댓글 {commentCount}개</span> : null}
    </div>
  )
}
