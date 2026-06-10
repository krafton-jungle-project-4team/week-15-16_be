import { useState, type SubmitEventHandler } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { PageHeader } from '../components/common/PageHeader'
import { useAuth } from '../contexts/useAuth'
import { getErrorMessage } from '../utils/errorMessage'

export function SignupPage() {
  const navigate = useNavigate()
  const { signupWithCredentials } = useAuth()
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const nickname = String(formData.get('nickname') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    if (!email || !nickname || !password) {
      setErrorMessage('이메일, 닉네임, 비밀번호를 모두 입력해주세요.')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMessage('')

      await signupWithCredentials({ email, nickname, password })
      navigate('/login')
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          '회원가입 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
        ),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="pageSection narrowPage">
      <PageHeader
        eyebrow="Auth"
        title="회원가입"
        description="질문과 답변에 표시될 닉네임을 함께 등록합니다."
      />

      <form className="authForm" onSubmit={handleSubmit}>
        <label className="fieldGroup">
          <span>이메일</span>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>

        <label className="fieldGroup">
          <span>닉네임</span>
          <input
            name="nickname"
            placeholder="troubleSolver"
            autoComplete="nickname"
          />
        </label>

        <label className="fieldGroup">
          <span>비밀번호</span>
          <input
            name="password"
            type="password"
            placeholder="8자 이상"
            autoComplete="new-password"
          />
        </label>

        <ErrorMessage message={errorMessage} />

        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? '가입 중...' : '회원가입'}
        </Button>
      </form>
    </section>
  )
}
