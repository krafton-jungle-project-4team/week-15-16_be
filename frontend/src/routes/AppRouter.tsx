import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { LoginPage } from '../pages/LoginPage'
import { MePage } from '../pages/MePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { PostDetailPage } from '../pages/PostDetailPage'
import { PostEditPage } from '../pages/PostEditPage'
import { PostNewPage } from '../pages/PostNewPage'
import { PostsPage } from '../pages/PostsPage'
import { SignupPage } from '../pages/SignupPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/posts" replace />} />
          <Route path="posts" element={<PostsPage />} />
          <Route path="posts/new" element={<PostNewPage />} />
          <Route path="posts/:postId" element={<PostDetailPage />} />
          <Route path="posts/:postId/edit" element={<PostEditPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route path="me" element={<MePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
