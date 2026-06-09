import { Link } from 'react-router-dom'
import { PageHeader } from '../components/common/PageHeader'

export function NotFoundPage() {
  return (
    <section className="pageSection narrowPage">
      <PageHeader
        eyebrow="404"
        title="페이지를 찾을 수 없습니다"
        description="주소를 확인하거나 질문 목록으로 돌아가 다시 탐색해보세요."
        actions={
          <Link to="/posts" className="button button-primary">
            질문 목록으로
          </Link>
        }
      />
    </section>
  )
}
