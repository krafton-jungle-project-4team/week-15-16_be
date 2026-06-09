import { Link } from 'react-router-dom'
import { PageHeader } from '../components/common/PageHeader'
import { PostList } from '../components/posts/PostList'
import { PostSearchBar } from '../components/posts/PostSearchBar'
import type { Post } from '../types/post'

const samplePosts: Array<{ post: Post; commentCount: number }> = [
  {
    post: {
      id: 1,
      title: 'NestJS JWT Guard 적용 후 공개 API까지 401이 발생합니다',
      content:
        'AuthGuard를 전역으로 등록한 뒤 @Public 데코레이터를 붙였는데 게시글 목록 조회에서도 401이 반환됩니다. Reflector 설정 위치와 metadata key가 의심됩니다.',
      author: { id: 1, nickname: 'serverlessKim' },
      tags: ['nestjs', 'jwt', 'authguard'],
      createdAt: '2026.06.09',
      updatedAt: '2026.06.09',
    },
    commentCount: 3,
  },
  {
    post: {
      id: 2,
      title: 'React Router 상세 페이지 새로고침 시 404가 납니다',
      content:
        'Vite 개발 서버에서는 정상인데 배포 환경에서 /posts/12로 직접 접근하면 서버 404가 뜹니다. SPA fallback 설정을 어디에 둬야 할까요?',
      author: { id: 2, nickname: 'frontendJin' },
      tags: ['react', 'vite', 'router'],
      createdAt: '2026.06.08',
      updatedAt: '2026.06.08',
    },
    commentCount: 5,
  },
]

export function PostsPage() {
  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Developer Q&A"
        title="트러블슈팅 질문 목록"
        description="막힌 지점을 질문하고, 해결 과정을 답변으로 남기는 개발자 Q&A 게시판입니다."
        actions={
          <Link to="/posts/new" className="button button-primary">
            질문하기
          </Link>
        }
      />

      <PostSearchBar />
      <PostList items={samplePosts} />

      <div className="paginationBar" aria-label="페이지네이션">
        <button className="button button-secondary" type="button">
          이전
        </button>
        <span>1 / 4</span>
        <button className="button button-secondary" type="button">
          다음
        </button>
      </div>
    </section>
  )
}
