export type AuthUser = {
  id: number
  email: string
  nickname: string
}

export type LoginResponse = {
  accessToken: string
  user: AuthUser
}

export type SignupResponse = AuthUser & {
  createdAt: string
}
