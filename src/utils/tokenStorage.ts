const ACCESS_KEY = 'wms.access'
const REFRESH_KEY = 'wms.refresh'

/**
 * Returns the stored JWT access token, or null when not signed in.
 */
export function getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_KEY)
}

/**
 * Returns the stored JWT refresh token, or null when not signed in.
 */
export function getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_KEY)
}

/**
 * Persists the access token and, when supplied, a new refresh token.
 */
export function saveTokens(access: string, refresh?: string): void {
    localStorage.setItem(ACCESS_KEY, access)
    if (refresh) {
        localStorage.setItem(REFRESH_KEY, refresh)
    }
}

/**
 * Removes both tokens, effectively signing the user out locally.
 */
export function clearTokens(): void {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem(REFRESH_KEY)
}
