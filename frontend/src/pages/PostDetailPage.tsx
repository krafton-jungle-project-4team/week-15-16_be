import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { CommentForm } from '../components/comments/CommentForm'
import { CommentList } from '../components/comments/CommentList'
import { PostMeta } from '../components/posts/PostMeta'
import { TagBadge } from '../components/posts/TagBadge'
import type { Comment } from '../types/comment'
import type { Post } from '../types/post'

const samplePost: Post = {
  id: 1,
  title: 'NestJS JWT Guard 적용 후 공개 API까지 401이 발생합니다',
  content:
    'AuthGuard를 APP_GUARD로 등록하고 @Public 데코레이터를 만들었습니다.\n\n로그인과 회원가입은 정상인데, 게시글 목록처럼 공개로 열어둔 API에서도 401이 발생합니다.\n\n확인한 내용은 다음과 같습니다.\n- 컨트롤러에는 @Public()을 붙였습니다.\n- JwtStrategy는 Bearer 토큰을 읽습니다.\n- Reflector로 metadata를 읽는 구조입니다.',
  author: { id: 1, nickname: 'serverlessKim' },
  tags: ['nestjs', 'jwt', 'authguard'],
  createdAt: '2026.06.09',
  updatedAt: '2026.06.09',
}

const sampleComments: Comment[] = [
  {
    id: 1,
    content:
      'Reflector의 getAllAndOverride에 context.getHandler(), context.getClass() 순서로 들어갔는지 먼저 확인해보세요. 메서드 metadata를 못 읽으면 공개 API도 guard를 타게 됩니다.',
    author: { id: 2, nickname: 'nestjsGuide' },
    postId: 1,
    createdAt: '2026.06.09',
    updatedAt: '2026.06.09',
  },
  {
    id: 2,
    content:
      '데코레이터에서 쓰는 key와 guard에서 읽는 key가 같은지도 자주 놓치는 지점입니다. 상수로 빼서 공유하면 실수를 줄일 수 있습니다.',
    author: { id: 3, nickname: 'authDebugger' },
    postId: 1,
    createdAt: '2026.06.09',
    updatedAt: '2026.06.09',
  },
]

export function PostDetailPage() {
  return (
    <section className="pageSection">
      <article className="questionDetail">
        <div className="questionHeader">
          <p className="eyebrow">Question Detail</p>
          <h1>{samplePost.title}</h1>
          <PostMeta
            author={samplePost.author.nickname}
            createdAt={samplePost.createdAt}
            commentCount={2}
          />
        </div>

        <div className="tagList" aria-label="기술 태그">
          {samplePost.tags.map((tag) => (
            <TagBadge key={tag} name={tag} />
          ))}
        </div>

        <div className="questionBody">
          {samplePost.content.split('\n').map((line, index) =>
            line ? <p key={index}>{line}</p> : <br key={index} />,
          )}
        </div>

        <div className="detailActions">
          <Link
            to={`/posts/${samplePost.id}/edit`}
            className="button button-secondary"
          >
            수정
          </Link>
          <Button variant="danger">삭제</Button>
        </div>
      </article>

      <section className="answersSection" aria-labelledby="answers-title">
        <div className="sectionTitleRow">
          <h2 id="answers-title">답변 {sampleComments.length}개</h2>
          <p>해결 과정과 참고한 근거를 함께 남겨주세요.</p>
        </div>

        <CommentForm />
        <CommentList comments={sampleComments} />
      </section>
    </section>
  )
}
