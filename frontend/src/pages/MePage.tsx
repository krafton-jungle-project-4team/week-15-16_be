import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { PageHeader } from '../components/common/PageHeader'
import { useAuth } from '../contexts/useAuth'

export function MePage() {
  const navigate = useNavigate()
  const { isInitializing, logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/posts')
  }

  return (
    <section className="pageSection narrowPage">
      <PageHeader
        eyebrow="Profile"
        title="내 정보"
        description="로그인한 사용자 정보를 확인하고 세션을 정리할 수 있습니다."
      />

      {isInitializing ? (
        <div className="profilePanel">
          <p>사용자 정보를 확인하는 중입니다.</p>
        </div>
      ) : user ? (
        <div className="profilePanel">
          <dl>
            <div>
              <dt>닉네임</dt>
              <dd>{user.nickname}</dd>
            </div>
            <div>
              <dt>이메일</dt>
              <dd>{user.email}</dd>
            </div>
          </dl>

          <Button variant="secondary" onClick={handleLogout}>
            로그아웃
          </Button>
        </div>
      ) : (
        <div className="profilePanel">
          <p>내 정보를 확인하려면 먼저 로그인해주세요.</p>
          <Link to="/login" className="button button-primary">
            로그인하러 가기
          </Link>
        </div>
      )}
    </section>
  )
}
