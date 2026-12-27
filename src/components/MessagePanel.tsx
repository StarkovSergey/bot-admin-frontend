import { cn } from 'cn'
import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import { LoadError } from '@/components/LoadError'
import { MessageItem } from '@/components/MessageItem'
import { MessagePagination } from '@/components/MessagePagination'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useDialogs } from '@/hooks/useDialogs'
import { useMessages } from '@/hooks/useMessages'
import { formatDialogName } from '@/lib/format'

type MessagePanelProps = {
  chatId: number | undefined
}

export const MessagePanel = ({ chatId }: MessagePanelProps) => {
  const [page, setPage] = useState(1)
  const { data: dialogsData } = useDialogs()
  const { data, isPending, isError, isFetching, isPlaceholderData, refetch } = useMessages(chatId, page)

  const totalPages = data?.pagination.totalPages ?? 0

  // Сообщений стало меньше, и запрошенной страницы больше нет — возвращаемся на последнюю
  if (!isPlaceholderData && totalPages > 0 && page > totalPages) {
    setPage(totalPages)
  }

  const selectedDialog = dialogsData?.dialogs.find((dialog) => dialog.chatId === chatId)
  const title = chatId === undefined ? 'Все диалоги' : formatDialogName(selectedDialog?.user ?? null, chatId)

  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center justify-between gap-2 border-b px-4 py-3">
        <h2 className="truncate font-medium">{title}</h2>
        {isFetching && (
          <LoaderCircle
            aria-label="Загрузка"
            role="status"
            className="size-4 shrink-0 animate-spin text-muted-foreground"
          />
        )}
      </header>

      {isError && (
        <div className="flex flex-col items-start gap-2 p-4">
          <LoadError onRetry={() => void refetch()} />
          {page > 1 && !data && (
            <Button variant="link" onClick={() => setPage(1)}>
              К свежим сообщениям
            </Button>
          )}
        </div>
      )}

      {isPending && (
        <div role="status" aria-label="Загрузка сообщений" className="flex flex-1 flex-col justify-end gap-3 p-4">
          <Skeleton className="h-14 w-2/3" />
          <Skeleton className="h-14 w-1/2 self-end" />
          <Skeleton className="h-14 w-3/5" />
        </div>
      )}

      {data && data.pagination.totalItems === 0 && (
        <p className="m-auto p-4 text-muted-foreground">Сообщений пока нет</p>
      )}

      {data && data.messages.length > 0 && (
        // flex-col-reverse держит прокрутку внизу, у самых новых сообщений страницы
        <div key={data.pagination.page} className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto">
          <ol className={cn('flex flex-col gap-3 p-4', isPlaceholderData && 'opacity-50')}>
            {data.messages.map((message) => (
              <MessageItem key={message.id} message={message} showDialog={chatId === undefined} />
            ))}
          </ol>
        </div>
      )}

      {totalPages > 0 && (
        <div className="mt-auto">
          <MessagePagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </section>
  )
}
