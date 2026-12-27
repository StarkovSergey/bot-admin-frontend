import { QueryCache, QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/api/client'

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => console.error(error),
  }),
  defaultOptions: {
    queries: {
      // Локальный бэкенд доступен и без интернета, поэтому не ставим запросы на паузу офлайн
      networkMode: 'always',
      // Ошибки 4xx повторять бессмысленно
      retry: (failureCount, error) => failureCount < 1 && !(error instanceof ApiError && error.status < 500),
    },
  },
})
