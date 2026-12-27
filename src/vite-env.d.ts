/// <reference types="vite/client" />

// Здесь нужен именно interface: он дополняет типы Vite
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
