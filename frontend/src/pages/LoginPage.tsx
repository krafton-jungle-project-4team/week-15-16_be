import { useState, type SubmitEventHandler } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ErrorMessage } from '../components/common/ErrorMessage'
import { PageHeader } from '../components/common/PageHeader'
import { useAuth } from '../contexts/useAuth'
import { getErrorMessage } from '../utils/errorMessage'

type LoginLocationState = {
  from?: string
}

function getRedirectPath(state: unknown) {
  const from =
    state && typeof state === 'object'
      ? (state as LoginLocationState).from
      : undefined

  return from?.startsWith('/') ? from : '/posts'
}

export function LoginPage() {
  const navigate = useNavigate() // React Router가 제공하는 페이지 이동 함수를 가져오는 Hook
  const location = useLocation()
  const { loginWithCredentials } = useAuth()
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault() // TS로 로그인 처리할 예정이니 브라우저의 기본 form 제출 동작을 막는 것

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    if (!email || !password) {
      setErrorMessage('이메일과 비밀번호를 모두 입력해주세요.')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMessage('')

      await loginWithCredentials({ email, password })
      navigate(getRedirectPath(location.state), { replace: true })
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          '로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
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
        title="로그인"
        description="질문 작성과 답변 등록을 위해 계정으로 로그인하세요."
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
          <span>비밀번호</span>
          <input
            name="password"
            type="password"
            placeholder="8자 이상"
            autoComplete="current-password"
          />
        </label>

        <ErrorMessage message={errorMessage} />
        
        {/* 로그인 요청 중일 떄는 다시 로그인 요청하지 못하게 버튼 비활성 */}
        <Button variant="primary" type="submit" disabled={isSubmitting}> 
          {isSubmitting ? '로그인 중...' : '로그인'}
        </Button>
      </form>
    </section>
  )
}
