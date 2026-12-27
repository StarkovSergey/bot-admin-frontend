import { CircleAlert } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

type LoadErrorProps = {
  onRetry: () => void
}

export const LoadError = ({ onRetry }: LoadErrorProps) => (
  <Alert variant="destructive">
    <CircleAlert />
    <AlertTitle>Не удалось загрузить данные, попробуйте позже</AlertTitle>
    <AlertDescription>
      <Button variant="outline" size="sm" className="mt-1.5" onClick={onRetry}>
        Повторить
      </Button>
    </AlertDescription>
  </Alert>
)
