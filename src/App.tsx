import { useState } from 'react'
import { DialogList } from '@/components/DialogList'
import { MessagePanel } from '@/components/MessagePanel'

const App = () => {
  const [selectedChatId, setSelectedChatId] = useState<number>()

  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b px-4 py-3">
        <h1 className="text-lg font-semibold">Админка Telegram-бота</h1>
      </header>

      <main className="flex min-h-0 flex-1 flex-col md:flex-row">
        <aside className="max-h-[35dvh] shrink-0 overflow-y-auto border-b md:max-h-none md:w-80 md:border-r md:border-b-0">
          <DialogList selectedChatId={selectedChatId} onSelect={setSelectedChatId} />
        </aside>

        {/* key сбрасывает страницу и кэш предыдущей выдачи при смене диалога */}
        <MessagePanel key={selectedChatId ?? 'all'} chatId={selectedChatId} />
      </main>
    </div>
  )
}

export default App
