import { apiGet } from './client'
import type { DialogsResponse, MessagesResponse } from './types'

type GetMessagesParams = {
  chatId?: number
  page: number
}

export const getDialogs = (signal?: AbortSignal) => apiGet<DialogsResponse>('admin-dialogs', {}, signal)

export const getMessages = ({ chatId, page }: GetMessagesParams, signal?: AbortSignal) =>
  apiGet<MessagesResponse>('admin-messages', { chatId, page }, signal)
