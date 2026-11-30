/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_BASE_URL?: string
    readonly REACT_APP_API_BASE_URL?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}

/** API base URL resolved at build time by vite.config.ts. */
declare const __API_BASE_URL__: string
