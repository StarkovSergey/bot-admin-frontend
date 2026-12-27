import type { User } from '@/api/types'

const dateTimeFormat = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export const formatDateTime = (isoDate: string) => dateTimeFormat.format(new Date(isoDate))

export const formatDialogName = (user: User | null, chatId: number) =>
  user ? [user.firstName, user.lastName].filter(Boolean).join(' ') : `Чат ${chatId}`
