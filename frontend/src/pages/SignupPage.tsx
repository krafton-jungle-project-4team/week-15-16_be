import { useState, type SubmitEventHandler } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiClientError } from '../api/client'
import { Button } from '../components/common/Button'
import { PageHeader } from '../components/common/PageHeader'
import { useAuth } from '../contexts/useAuth'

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
      setErrorMessage(getSignupErrorMessage(error))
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

        {errorMessage ? <p className="formError">{errorMessage}</p> : null}

        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? '가입 중...' : '회원가입'}
        </Button>
      </form>
    </section>
  )
}

function getSignupErrorMessage(error: unknown) {
  if (error instanceof ApiClientError) {
    return error.message
  }

  return '회원가입 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
}
