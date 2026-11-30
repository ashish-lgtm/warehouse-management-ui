import { createContext } from 'react'
import type { LoginRequest, User } from '../types/auth'

export type AuthStatus = 'checking' | 'authenticated' | 'anonymous'

export interface AuthContextValue {
    user: User | null
    status: AuthStatus
    login: (credentials: LoginRequest) => Promise<User>
    logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
