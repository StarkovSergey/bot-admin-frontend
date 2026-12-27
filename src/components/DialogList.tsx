import { cn } from 'cn'
import type { ReactNode } from 'react'
import { LoadError } from '@/components/LoadError'
import { Skeleton } from '@/components/ui/skeleton'
import { useDialogs } from '@/hooks/useDialogs'
import { formatDateTime, formatDialogName } from '@/lib/format'

type DialogButtonProps = {
  isSelected: boolean
  onClick: () => void
  children: ReactNode
}

const DialogButton = ({ isSelected, onClick, children }: DialogButtonProps) => (
  <button
    type="button"
    aria-current={isSelected ? 'true' : undefined}
    className={cn(
      'w-full cursor-pointer rounded-lg px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
      isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
    )}
    onClick={onClick}>
    {children}
  </button>
)

type DialogListProps = {
  selectedChatId: number | undefined
  onSelect: (chatId: number | undefined) => void
}

export const DialogList = ({ selectedChatId, onSelect }: DialogListProps) => {
  const { data, isPending, isError, refetch } = useDialogs()

  return (
    <nav aria-label="Диалоги" className="flex flex-col gap-1 p-2">
      <DialogButton isSelected={selectedChatId === undefined} onClick={() => onSelect(undefined)}>
        <span className="font-medium">Все диалоги</span>
      </DialogButton>

      {isError && <LoadError onRetry={() => void refetch()} />}

      {isPending && (
        <div role="status" aria-label="Загрузка диалогов" className="flex flex-col gap-1">
          <Skeleton className="h-16" />
          <Skeleton className="h-16" />
        </div>
      )}

      {data?.dialogs.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">Диалогов пока нет</p>}

      {data?.dialogs.map(({ chatId, user, lastMessage }) => {
        const isSelected = chatId === selectedChatId
        const secondaryText = isSelected ? 'text-primary-foreground/70' : 'text-muted-foreground'

        return (
          <DialogButton key={chatId} isSelected={isSelected} onClick={() => onSelect(chatId)}>
            <span className="flex items-baseline justify-between gap-2">
              <span className="truncate font-medium">{formatDialogName(user, chatId)}</span>
              <time dateTime={lastMessage.sentAt} className={cn('shrink-0 text-xs', secondaryText)}>
                {formatDateTime(lastMessage.sentAt)}
              </time>
            </span>
            {user?.username && <span className={cn('block truncate text-xs', secondaryText)}>@{user.username}</span>}
            <span className={cn('block truncate text-sm', secondaryText)}>
              {lastMessage.role === 'assistant' && 'Бот: '}
              {lastMessage.text}
            </span>
          </DialogButton>
        )
      })}
    </nav>
  )
}
