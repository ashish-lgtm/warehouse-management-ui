const DEFAULT_API_BASE_URL = 'http://127.0.0.1:8000'

/**
 * Resolves the backend base URL from the environment.
 * Order: VITE_API_BASE_URL, REACT_APP_API_BASE_URL, the build-time value
 * injected by vite.config.ts (covers API_BASE_URL), then a local default.
 * Trailing slashes are removed so paths can be appended safely.
 */
function resolveApiBaseUrl(): string {
    const raw =
        import.meta.env.VITE_API_BASE_URL ||
        import.meta.env.REACT_APP_API_BASE_URL ||
        __API_BASE_URL__ ||
        DEFAULT_API_BASE_URL
    return raw.replace(/\/+$/, '')
}

export const API_BASE_URL = resolveApiBaseUrl()
