// Контракт: https://github.com/StarkovSergey/subabase-bot/blob/main/docs/api/admin-api.md

export type User = {
  id: number
  firstName: string
  lastName: string | null
  username: string | null
}

export type Role = 'user' | 'assistant'

export type Dialog = {
  chatId: number
  user: User | null
  lastMessage: {
    role: Role
    text: string
    sentAt: string
  }
}

export type Author = ({ type: 'user' } & User) | { type: 'bot' }

export type Message = {
  id: number
  chatId: number
  role: Role
  text: string
  sentAt: string
  author: Author
  dialog: {
    chatId: number
    user: User | null
  }
}

export type Pagination = {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export type DialogsResponse = {
  dialogs: Dialog[]
}

export type MessagesResponse = {
  messages: Message[]
  pagination: Pagination
}
