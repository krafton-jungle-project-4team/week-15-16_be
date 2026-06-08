import { NavLink, Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <div className="appLayout">
      <header className="appHeader">
        <NavLink to="/posts" className="brandLink">
          DevTrouble
        </NavLink>
        <nav className="mainNav" aria-label="주요 메뉴">
          <NavLink to="/posts">질문 목록</NavLink>
          <NavLink to="/posts/new">질문하기</NavLink>
          <NavLink to="/login">로그인</NavLink>
          <NavLink to="/signup">회원가입</NavLink>
        </nav>
      </header>
      <main className="appMain">
        <Outlet />
      </main>
    </div>
  )
}
