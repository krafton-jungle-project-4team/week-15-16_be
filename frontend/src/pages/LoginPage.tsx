import { Button } from '../components/common/Button'
import { PageHeader } from '../components/common/PageHeader'

export function LoginPage() {
  return (
    <section className="pageSection narrowPage">
      <PageHeader
        eyebrow="Auth"
        title="로그인"
        description="질문 작성과 답변 등록을 위해 계정으로 로그인하세요."
      />

      <form className="authForm">
        <label className="fieldGroup">
          <span>이메일</span>
          <input name="email" type="email" placeholder="you@example.com" />
        </label>

        <label className="fieldGroup">
          <span>비밀번호</span>
          <input name="password" type="password" placeholder="8자 이상" />
        </label>

        <Button variant="primary" type="submit">
          로그인
        </Button>
      </form>
    </section>
  )
}
