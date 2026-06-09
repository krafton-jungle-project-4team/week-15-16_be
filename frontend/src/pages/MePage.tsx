import { Button } from '../components/common/Button'
import { PageHeader } from '../components/common/PageHeader'

export function MePage() {
  return (
    <section className="pageSection narrowPage">
      <PageHeader
        eyebrow="Profile"
        title="내 정보"
        description="로그인한 사용자 정보와 로그아웃 흐름을 연결할 화면입니다."
      />

      <div className="profilePanel">
        <dl>
          <div>
            <dt>닉네임</dt>
            <dd>frontendJin</dd>
          </div>
          <div>
            <dt>이메일</dt>
            <dd>you@example.com</dd>
          </div>
        </dl>

        <Button variant="secondary">로그아웃</Button>
      </div>
    </section>
  )
}
