import { PageHeader } from '../components/common/PageHeader'
import { PostForm } from '../components/posts/PostForm'

export function PostNewPage() {
  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Ask Question"
        title="새 질문 작성"
        description="문제 상황, 재현 방법, 시도한 해결책을 적으면 답변자가 더 빠르게 맥락을 잡을 수 있습니다."
      />
      <PostForm mode="create" />
    </section>
  )
}
