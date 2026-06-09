import type { ApiErrorResponse } from '../types/api'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001'

type RequestOptions = {
  accessToken?: string
  body?: unknown
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  query?: Record<string, string | number | undefined>
}

export class ApiClientError extends Error {
  statusCode: number
  response?: ApiErrorResponse

  constructor(statusCode: number, message: string, response?: ApiErrorResponse) {
    super(message)
    this.name = 'ApiClientError'
    this.statusCode = statusCode
    this.response = response
  }
}

export async function apiRequest<T>(
  path: string,
  { accessToken, body, method = 'GET', query }: RequestOptions = {},
): Promise<T> {
  const url = new URL(path, API_BASE_URL)

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value))
    }
  })

  const response = await fetch(url, {
    method,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), // 삼항 연산자의 결과가 객체이기 때문에 ... (객체 펼치기)를 사용
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const errorResponse = await parseJson<ApiErrorResponse>(response)
    const message = Array.isArray(errorResponse?.message)
      ? errorResponse.message.join(', ')
      : errorResponse?.message || '요청 처리 중 오류가 발생했습니다.'

    throw new ApiClientError(response.status, message, errorResponse)
  }

  return parseJson<T>(response)
}

async function parseJson<T>(response: Response): Promise<T> {
  const text = await response.text()

  if (!text) {
    return undefined as T
  }

  return JSON.parse(text) as T
}
