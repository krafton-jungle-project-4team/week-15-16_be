import { ApiClientError } from '../api/client'

export function getErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof ApiClientError) {
    return error.message
  }

  return fallbackMessage
}
