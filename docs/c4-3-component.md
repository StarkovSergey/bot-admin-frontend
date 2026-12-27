# C4 Level 3 — Component (Админка)

Компоненты SPA-админки (React, TypeScript, Vite), код лежит в `src/`. Слои зависят сверху вниз: `components` → `hooks` → `api`. `fetch` вызывается только в `api/client.ts`.

Данные отдаёт бэкенд бота по [контракту Admin API](https://github.com/StarkovSergey/subabase-bot/blob/main/docs/api/admin-api.md), остальные уровни C4 описаны в [репозитории бэкенда](https://github.com/StarkovSergey/subabase-bot/tree/main/docs/c4).

```mermaid
C4Component
title Component Diagram — Админка Telegram-бота

Person(owner, "Владелец бота", "Читает переписку")

Container_Boundary(spa, "Админка (SPA в браузере)") {
    Boundary(presentation, "components", "Интерфейс") {
        Component(message_item, "MessageItem", "React", "Сообщение: автор, время, текст")
        Component(app, "App", "React", "Каркас экрана, хранит выбранный диалог")
        Component(pagination, "MessagePagination", "React", "Кнопки «Старее» и «Новее»")
        Component(dialog_list, "DialogList", "React", "«Все диалоги» и список чатов")
        Component(load_error, "LoadError", "React", "Ошибка загрузки и «Повторить»")
        Component(message_panel, "MessagePanel", "React", "Сообщения, номер страницы, состояния")
    }

    Boundary(data, "hooks и lib", "Серверные данные") {
        Component(use_dialogs, "useDialogs", "TanStack Query", "Список диалогов")
        Component(query_client, "queryClient", "TanStack Query", "Кэш и повторы запросов, кроме 4xx")
        Component(use_messages, "useMessages", "TanStack Query", "Страница сообщений")
    }

    Boundary(api, "api", "Доступ к бэкенду") {
        Component(admin_api, "adminApi", "TypeScript Module", "getDialogs, getMessages")
        Component(api_client, "client", "fetch", "Базовый URL из VITE_API_URL, таймаут, ApiError")
    }
}

Boundary(external, "Бэкенд бота") {
    System_Ext(backend, "Admin API", "Supabase Edge Functions")
}

UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")

Rel(owner, app, "Открывает в браузере")
Rel(app, dialog_list, "выбор диалога")
Rel(app, message_panel, "chatId")
Rel(message_panel, message_item, "сообщения")
Rel(message_panel, pagination, "страница")
Rel(dialog_list, load_error, "ошибка")
Rel(message_panel, load_error, "ошибка")
Rel(dialog_list, use_dialogs, "диалоги")
Rel(message_panel, use_dialogs, "имя диалога")
Rel(message_panel, use_messages, "chatId, page")
Rel(use_dialogs, query_client, "кэш")
Rel(use_messages, query_client, "кэш")
Rel(use_dialogs, admin_api, "getDialogs")
Rel(use_messages, admin_api, "getMessages")
Rel(admin_api, api_client, "apiGet")
Rel(api_client, backend, "GET /admin-dialogs, /admin-messages", "HTTPS, JSON")
```

На схеме не показаны общие модули без своей логики загрузки: компоненты shadcn/ui (`components/ui/`), форматирование дат и имён (`lib/format.ts`) и типы ответов (`api/types.ts`).
