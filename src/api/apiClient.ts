import { API_BASE_URL } from '../utils/env'
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from '../utils/tokenStorage'
import { ApiError, parseErrorPayload } from './ApiError'
import type { RefreshResponse } from '../types/auth'

type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'

export interface RequestOptions {
    method?: HttpMethod
    body?: unknown
    signal?: AbortSignal
    /** Attach the bearer token and attempt a refresh on 401 (default true). */
    auth?: boolean
}

type AuthFailureListener = () => void

const authFailureListeners = new Set<AuthFailureListener>()
let refreshInFlight: Promise<string | null> | null = null

/**
 * Registers a callback fired when the session can no longer be refreshed.
 * Returns an unsubscribe function. Used by AuthProvider to sign the user out.
 */
export function onAuthFailure(listener: AuthFailureListener): () => void {
    authFailureListeners.add(listener)
    return () => {
        authFailureListeners.delete(listener)
    }
}

/**
 * Clears tokens and notifies every auth-failure listener.
 */
function notifyAuthFailure(): void {
    clearTokens()
    authFailureListeners.forEach((listener) => listener())
}

/**
 * Reads a response body as JSON when possible, otherwise as text.
 * Returns null for empty bodies (e.g. 204 No Content).
 */
async function readBody(response: Response): Promise<unknown> {
    const text = await response.text()
    if (!text) {
        return null
    }
    try {
        return JSON.parse(text)
    } catch {
        return text
    }
}

/**
 * Exchanges the refresh token for a new access token.
 * Concurrent callers share a single in-flight request.
 * Resolves to the new access token, or null if refreshing failed.
 */
async function refreshAccessToken(): Promise<string | null> {
    const refresh = getRefreshToken()
    if (!refresh) {
        return null
    }
    if (!refreshInFlight) {
        refreshInFlight = (async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/auth/refresh/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({ refresh }),
                })
                if (!response.ok) {
                    return null
                }
                const data = (await response.json()) as RefreshResponse
                saveTokens(data.access, data.refresh)
                return data.access
            } catch {
                return null
            } finally {
                refreshInFlight = null
            }
        })()
    }
    return refreshInFlight
}

/**
 * Performs a single fetch with JSON headers and an optional bearer token.
 * Network failures are converted to ApiError with status 0.
 */
async function send(path: string, options: RequestOptions, token: string | null): Promise<Response> {
    const headers: Record<string, string> = { Accept: 'application/json' }
    if (options.body !== undefined) {
        headers['Content-Type'] = 'application/json'
    }
    if (token) {
        headers.Authorization = `Bearer ${token}`
    }
    try {
        return await fetch(`${API_BASE_URL}${path}`, {
            method: options.method ?? 'GET',
            headers,
            body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
            signal: options.signal,
        })
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            throw error
        }
        throw new ApiError(0, 'Unable to reach the server. Check your connection.')
    }
}

/**
 * Typed JSON request against the backend.
 * - Adds `Authorization: Bearer <access>` for authenticated calls.
 * - On 401, refreshes the access token once and retries.
 * - If the refresh fails, clears the session and notifies listeners.
 * - Throws ApiError for any non-2xx response.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const useAuth = options.auth ?? true
    let response = await send(path, options, useAuth ? getAccessToken() : null)

    if (response.status === 401 && useAuth) {
        const newToken = await refreshAccessToken()
        if (newToken) {
            response = await send(path, options, newToken)
        }
        if (!newToken || response.status === 401) {
            notifyAuthFailure()
        }
    }

    const body = await readBody(response)
    if (!response.ok) {
        throw parseErrorPayload(response.status, body)
    }
    return body as T
}

export const apiClient = {
    /** GET request returning parsed JSON. */
    get: <T>(path: string, signal?: AbortSignal) => apiRequest<T>(path, { signal }),
    /** POST request with a JSON body. */
    post: <T>(path: string, body?: unknown, options: Omit<RequestOptions, 'method' | 'body'> = {}) =>
        apiRequest<T>(path, { ...options, method: 'POST', body }),
    /** PATCH request with a JSON body. */
    patch: <T>(path: string, body: unknown) => apiRequest<T>(path, { method: 'PATCH', body }),
    /** DELETE request. */
    delete: <T = void>(path: string) => apiRequest<T>(path, { method: 'DELETE' }),
}
