import { useContext } from 'react'
import { AuthContext, type AuthContextValue } from '../contexts/AuthContext'

/**
 * Returns the current auth session (user, status, login, logout).
 * Throws if used outside of AuthProvider to surface wiring mistakes early.
 */
export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
