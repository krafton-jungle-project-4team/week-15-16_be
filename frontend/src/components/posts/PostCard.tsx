import { Link } from 'react-router-dom'
import type { Post } from '../../types/post'
import { PostMeta } from './PostMeta'
import { TagBadge } from './TagBadge'

type PostCardProps = {
  post: Post
  commentCount?: number
}

function stripMarkdown(content: string) {
  return content
    .replace(/```[\s\S]*?```/g, '코드 블록')
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/^[-*]\s+/gm, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function PostCard({ post, commentCount }: PostCardProps) {
  const plainContent = stripMarkdown(post.content)
  const preview =
    plainContent.length > 140
      ? `${plainContent.slice(0, 140)}...`
      : plainContent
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
