import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getMessages } from '@/api/adminApi'

// Пока грузится соседняя страница, показываем предыдущую.
// Компонент с этим хуком нужно пересоздавать (key) при смене диалога, иначе мелькнут чужие сообщения.
export const useMessages = (chatId: number | undefined, page: number) =>
  useQuery({
    queryKey: ['messages', chatId ?? 'all', page],
    queryFn: ({ signal }) => getMessages({ chatId, page }, signal),
    placeholderData: keepPreviousData,
  })
