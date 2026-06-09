import { Button } from '../components/common/Button'
import { PageHeader } from '../components/common/PageHeader'

export function SignupPage() {
  return (
    <section className="pageSection narrowPage">
      <PageHeader
        eyebrow="Auth"
        title="회원가입"
        description="질문과 답변에 표시될 닉네임을 함께 등록합니다."
      />

      <form className="authForm">
        <label className="fieldGroup">
          <span>이메일</span>
          <input name="email" type="email" placeholder="you@example.com" />
        </label>

        <label className="fieldGroup">
          <span>닉네임</span>
          <input name="nickname" placeholder="troubleSolver" />
        </label>

        <label className="fieldGroup">
          <span>비밀번호</span>
          <input name="password" type="password" placeholder="8자 이상" />
        </label>

        <Button variant="primary" type="submit">
          회원가입
        </Button>
      </form>
    </section>
  )
}
