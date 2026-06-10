import { createContext } from 'react'
import type { LoginRequest, SignupRequest } from '../api/authApi'
import type { AuthUser } from '../types/auth'

export type AuthContextValue = {
  accessToken: string | null
  isAuthenticated: boolean
  isInitializing: boolean
  user: AuthUser | null
  loginWithCredentials: (credentials: LoginRequest) => Promise<AuthUser>
  logout: () => void
  signupWithCredentials: (credentials: SignupRequest) => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
