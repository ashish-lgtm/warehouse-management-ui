import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue, type AuthStatus } from './AuthContext'
import { fetchCurrentUser, login as loginRequest } from '../api/authApi'
import { onAuthFailure } from '../api/apiClient'
import { clearTokens, getAccessToken, saveTokens } from '../utils/tokenStorage'
import type { LoginRequest, User } from '../types/auth'

interface AuthProviderProps {
    children: ReactNode
}

/**
 * Owns the authenticated session for the whole app.
 * - On mount, restores the user from a stored token via /api/auth/me/.
 * - Exposes login/logout and the current user/status through AuthContext.
 * - Signs out automatically when the API client reports an unrecoverable 401.
 */
export default function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null)
    const [status, setStatus] = useState<AuthStatus>(() => (getAccessToken() ? 'checking' : 'anonymous'))

    useEffect(() => {
        if (!getAccessToken()) {
            return
        }
        const controller = new AbortController()
        fetchCurrentUser(controller.signal)
            .then((current) => {
                setUser(current)
                setStatus('authenticated')
            })
            .catch((error: unknown) => {
                if (error instanceof DOMException && error.name === 'AbortError') {
                    return
                }
                clearTokens()
                setUser(null)
                setStatus('anonymous')
            })
        return () => controller.abort()
    }, [])

    useEffect(() => {
        return onAuthFailure(() => {
            setUser(null)
            setStatus('anonymous')
        })
    }, [])

    /**
     * Signs in with credentials, stores the JWT pair and returns the user.
     */
    const login = useCallback(async (credentials: LoginRequest): Promise<User> => {
        const response = await loginRequest(credentials)
        saveTokens(response.access, response.refresh)
        setUser(response.user)
        setStatus('authenticated')
        return response.user
    }, [])

    /**
     * Clears stored tokens and resets the session to anonymous.
     */
    const logout = useCallback(() => {
        clearTokens()
        setUser(null)
        setStatus('anonymous')
    }, [])

    const value = useMemo<AuthContextValue>(() => ({ user, status, login, logout }), [user, status, login, logout])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
