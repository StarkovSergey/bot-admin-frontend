import { cn } from 'cn'
import type { Message } from '@/api/types'
import { Badge } from '@/components/ui/badge'
import { formatDateTime, formatDialogName } from '@/lib/format'

type MessageItemProps = {
  message: Message
  showDialog: boolean
}

export const MessageItem = ({ message, showDialog }: MessageItemProps) => {
  const { author, chatId, dialog, role, sentAt, text } = message
  const isBot = role === 'assistant'

  return (
    <li className={cn('flex max-w-[85%] flex-col gap-1 md:max-w-[70%]', isBot ? 'items-end self-end' : 'items-start')}>
      {showDialog && <Badge variant="outline">Диалог: {formatDialogName(dialog.user, chatId)}</Badge>}

      <div className="text-xs text-muted-foreground">
        <span className="font-medium text-foreground">
          {author.type === 'bot' ? 'Бот' : formatDialogName(author, chatId)}
        </span>
        {author.type === 'user' && author.username && <span> @{author.username}</span>}
        <span> · </span>
        <time dateTime={sentAt}>{formatDateTime(sentAt)}</time>
      </div>

      <p
        className={cn(
          'max-w-full rounded-2xl px-3.5 py-2 text-sm whitespace-pre-wrap wrap-anywhere',
          isBot ? 'rounded-br-sm bg-primary text-primary-foreground' : 'rounded-bl-sm bg-muted'
        )}>
        {text}
      </p>
    </li>
  )
}
