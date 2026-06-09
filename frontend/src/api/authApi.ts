import type { AuthUser, LoginResponse, SignupResponse } from '../types/auth'
import { apiRequest } from './client'

export type LoginRequest = {
  email: string
  password: string
}

export type SignupRequest = {
  email: string
  password: string
  nickname: string
}

export function signup(body: SignupRequest) {
  return apiRequest<SignupResponse>('/auth/signup', {
    method: 'POST',
    body,
  })
}

export function login(body: LoginRequest) {
  return apiRequest<LoginResponse>('/auth/login', {
    method: 'POST',
    body,
  })
}

export function getMe(accessToken: string) {
  return apiRequest<AuthUser>('/auth/me', {
    accessToken,
  })
}
