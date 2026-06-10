import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  getMe,
  login,
  signup,
  type LoginRequest,
  type SignupRequest,
} from '../api/authApi'
import type { AuthUser } from '../types/auth'
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from '../utils/authToken'
import { AuthContext, type AuthContextValue } from './authContextValue'

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [accessToken, setAccessTokenState] = useState<string | null>(() =>
    getAccessToken(),
  )
  const [isInitializing, setIsInitializing] = useState(true)
  const [user, setUser] = useState<AuthUser | null>(null)

  /*
  clearAccessToken : 컴포넌트 밖에서 import한 함수라서 랜더마다 바뀌지 않음
  setAccessTokenState, setUser : React state setter 함수는 React가 항상 같은 함수로 보장한다.
  따라서 dependency에 아무것도 안들어감
  즉, 첫 랜더릴 때만 실행
  */
  const logout = useCallback(() => {
    clearAccessToken()
    setAccessTokenState(null)
    setUser(null)
  }, []) 

  useEffect(() => {
    let ignore = false

    async function restoreUser() {
      const savedAccessToken = getAccessToken()

      if (!savedAccessToken) {
        setIsInitializing(false)
        return
      }

      try {
        const currentUser = await getMe(savedAccessToken)

        if (!ignore) {
          setAccessTokenState(savedAccessToken)
          setUser(currentUser)
        }
      } catch {
        if (!ignore) {
          logout()
        }
      } finally {
        if (!ignore) {
          setIsInitializing(false)
        }
      }
    }

    restoreUser()

    return () => {
      ignore = true
    }
  }, [logout]) // dependency가 logout이기 때문에 사실상 이 useEffect도 첫 랜더링 때만 실행

  const loginWithCredentials = useCallback(
    async (credentials: LoginRequest) => {
      const response = await login(credentials)

      setAccessToken(response.accessToken)
      setAccessTokenState(response.accessToken)
      setUser(response.user)

      return response.user
    },
    [],
  )

  const signupWithCredentials = useCallback(
    async (credentials: SignupRequest) => {
      await signup(credentials)
    },
    [],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      accessToken,
      isAuthenticated: Boolean(accessToken && user),
      isInitializing,
      user,
      loginWithCredentials,
      logout,
      signupWithCredentials,
    }),
    [
      accessToken,
      isInitializing,
      loginWithCredentials,
      logout,
      signupWithCredentials,
      user,
    ],
  )
  /*
  React Context는 아래쪽(자식) 컴포넌트들이 공유해서 꺼내 쓸 수 있는 값의 통로이다. 이 통로에 실제 값을 넣어서 아래 컴포넌트에게 공급하는 컴포넌트가 Context.Provider
  여기서는 자식 컴포넌트에게 value를 담은 AuthContext를 설정해준다.
  */
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider> 
   
}
