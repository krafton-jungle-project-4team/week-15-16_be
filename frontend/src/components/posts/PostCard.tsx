import { Link } from 'react-router-dom'
import type { Post } from '../../types/post'
import { PostMeta } from './PostMeta'
import { TagBadge } from './TagBadge'

type PostCardProps = {
  post: Post
  commentCount?: number
}

export function PostCard({ post, commentCount }: PostCardProps) {
  const preview =
    post.content.length > 140 ? `${post.content.slice(0, 140)}...` : post.content
  const visibleCommentCount = commentCount ?? post.commentCount

  return (
    <Link
      aria-label={`${post.title} 상세 보기`}
      className="postCard"
      to={`/posts/${post.id}`}
    >
      <article>
        <div className="postCardBody">
          <h2 className="postCardTitle">{post.title}</h2>
          <p className="postPreview">{preview}</p>
        </div>

        <div className="tagList" aria-label="기술 태그">
          {post.tags.map((tag) => (
            <TagBadge key={tag} name={tag} />
          ))}
        </div>

        <PostMeta
          author={post.author.nickname}
          createdAt={post.createdAt}
          commentCount={visibleCommentCount}
        />
      </article>
    </Link>
  )
}
