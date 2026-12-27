Данное приложение — это админка для Telegram-бота: список диалогов и сообщения с пагинацией по 5. Авторизации пока нет.

## Контракт API

При реализации функционала смотри файл, где хранится API, в репозитории бэкенда: [admin-api](https://github.com/StarkovSergey/subabase-bot/blob/main/docs/api/admin-api.md). Если API меняется, сначала обновляется этот файл.

## Стек

- React 19 (с React Compiler), TypeScript, Vite
- TanStack Query — загрузка и кэш серверных данных
- shadcn/ui (стиль `radix-nova`) и Tailwind CSS v4
- Oxlint и Prettier
- pnpm, Node.js из `.nvmrc`

## Структура

```
src/
  api/            запросы к API и типы ответов — единственное место, где есть fetch
  hooks/          хуки TanStack Query поверх api/
  components/     компоненты админки
  components/ui/  компоненты shadcn/ui
  lib/            QueryClient и форматирование
```

Компоненты не вызывают `fetch` напрямую: они берут данные из хуков в `hooks/`.

## Команды

```bash
nvm use              # версия Node.js из .nvmrc
pnpm install         # зависимости
pnpm dev             # локальный запуск, http://localhost:5173
pnpm build           # проверка типов и сборка в dist/
pnpm preview         # посмотреть собранное
pnpm lint            # Oxlint
pnpm format          # Prettier
pnpm format:check
```

Для локального запуска нужен поднятый стек бэкенда (`deno task dev:start` в репозитории бота).

## Переменные окружения

| Переменная     | Назначение                                  |
| -------------- | ------------------------------------------- |
| `VITE_API_URL` | Базовый URL Edge-функций, без имени функции |

Подставляется при сборке: после изменения нужно пересобрать приложение. Всё с префиксом `VITE_` попадает в браузер, поэтому секреты сюда не кладутся.

- Пример без значения — `.env.example`.
- Локально — `.env.local` (не коммитится): `VITE_API_URL=http://127.0.0.1:54321/functions/v1`
- На Render — в настройках сайта: `https://<project-ref>.supabase.co/functions/v1`

## Деплой

Render Static Site, настройки описаны в `render.yaml` (Blueprint): ветка `week4`, сборка `pnpm install --frozen-lockfile && pnpm run build`, папка публикации `dist`. Менять их нужно в файле, а не в панели Render; значение `VITE_API_URL` задаётся в панели.

## Code style

- Компоненты — стрелочные функции, без `FC`; `type` вместо `interface`, где можно.
- Классы объединяются через `cn` (замена `clsx` + `tailwind-merge`).
- Если нужен CSS-модуль: классы в camelCase, импорт `import s from './Name.module.css'`.
