import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

type MessagePaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

// Страница 1 — самые свежие сообщения, поэтому «Старее» увеличивает номер
export const MessagePagination = ({ page, totalPages, onPageChange }: MessagePaginationProps) => (
  <nav aria-label="Страницы сообщений" className="flex items-center justify-between gap-2 border-t px-4 py-3">
    <Button variant="outline" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
      <ChevronLeft data-icon="inline-start" />
      Старее
    </Button>
    <span className="text-sm text-muted-foreground">
      Страница {page} из {totalPages}
    </span>
    <Button variant="outline" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
      Новее
      <ChevronRight data-icon="inline-end" />
    </Button>
  </nav>
)
