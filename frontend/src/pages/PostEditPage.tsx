import { PageHeader } from '../components/common/PageHeader'
import { PostForm } from '../components/posts/PostForm'

export function PostEditPage() {
  return (
    <section className="pageSection">
      <PageHeader
        eyebrow="Edit Question"
        title="질문 수정"
        description="기존 질문의 제목, 본문, 태그를 다시 정리하는 화면입니다."
      />
      <PostForm
        mode="edit"
        defaultTitle="NestJS JWT Guard 적용 후 공개 API까지 401이 발생합니다"
        defaultContent="AuthGuard를 APP_GUARD로 등록하고 @Public 데코레이터를 만들었습니다. 공개 API에서도 401이 발생하는 상황입니다."
        defaultTagText="nestjs, jwt, authguard"
      />
    </section>
  )
}
