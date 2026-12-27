const REQUEST_TIMEOUT_MS = 15_000

const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '')

export class ApiError extends Error {
  readonly status: number
  readonly code: string | undefined

  constructor(status: number, message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

type ErrorBody = {
  error?: {
    code?: string
    message?: string
  }
}

type QueryParams = Record<string, number | undefined>

export const apiGet = async <T>(path: string, params: QueryParams = {}, signal?: AbortSignal): Promise<T> => {
  if (!baseUrl) {
    throw new Error('Не задана переменная окружения VITE_API_URL')
  }

  const url = new URL(`${baseUrl}/${path}`)

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value))
    }
  }

  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  const response = await fetch(url, { signal: signal ? AbortSignal.any([signal, timeout]) : timeout })

  if (!response.ok) {
    const body: ErrorBody | null = await response.json().catch(() => null)

    throw new ApiError(response.status, body?.error?.message ?? `HTTP ${response.status}`, body?.error?.code)
  }

  return response.json() as Promise<T>
}
