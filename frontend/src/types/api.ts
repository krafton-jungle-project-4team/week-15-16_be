export type ApiErrorResponse = {
  success: false
  statusCode: number
  message: string | string[]
  path: string
  timestamp: string
}

export type DeleteResponse = {
  id: number
  deleted: true
}
