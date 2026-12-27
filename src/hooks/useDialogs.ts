import { useQuery } from '@tanstack/react-query'
import { getDialogs } from '@/api/adminApi'

export const useDialogs = () =>
  useQuery({
    queryKey: ['dialogs'],
    queryFn: ({ signal }) => getDialogs(signal),
  })
