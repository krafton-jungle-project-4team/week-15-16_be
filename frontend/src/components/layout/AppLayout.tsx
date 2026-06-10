import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/useAuth'

export function AppLayout() {
  const navigate = useNavigate()
  const { isAuthenticated, logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/posts')
  }

  return (
    <div className="appLayout">
      <header className="appHeader">
        <NavLink to="/posts" className="brandLink">
          DevTrouble
        </NavLink>
        <nav className="mainNav" aria-label="주요 메뉴">
          <NavLink to="/posts">질문 목록</NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/posts/new">질문하기</NavLink>
              <NavLink to="/me">{user?.nickname ?? '내 정보'}</NavLink>
              <button
                className="navButton"
                type="button"
                onClick={handleLogout}
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">로그인</NavLink>
              <NavLink to="/signup">회원가입</NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="appMain">
        <Outlet />
      </main>
    </div>
  )
}
