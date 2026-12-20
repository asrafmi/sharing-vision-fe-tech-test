import axios, { isAxiosError } from 'axios'
import type { ArticleFieldErrors } from '../types/article'

export class ApiError extends Error {
  readonly status: number
  readonly fields: ArticleFieldErrors

  constructor(message: string, status: number, fields: ArticleFieldErrors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

interface ErrorBody {
  error?: string
  fields?: ArticleFieldErrors
}

export const http = axios.create({ baseURL: '/api' })

http.interceptors.response.use(
  (response) => {
    // The API always answers with JSON. Anything else means the request never reached it.
    if (typeof response.data !== 'object' || response.data === null) {
      throw new ApiError(`Request failed (${response.status})`, response.status)
    }
    return response
  },
  (error: unknown) => {
    if (!isAxiosError<ErrorBody>(error) || !error.response) {
      throw new ApiError('Cannot reach the server', 0)
    }
    const { status, data } = error.response
    throw new ApiError(data?.error ?? `Request failed (${status})`, status, data?.fields)
  },
)
