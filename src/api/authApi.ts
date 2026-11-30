import { apiClient } from './apiClient'
import type { LoginRequest, LoginResponse, User } from '../types/auth'

/**
 * Authenticates with username/password and returns tokens plus the user.
 * Sent without a bearer token so a stale session cannot interfere.
 */
export function login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/api/auth/login/', credentials, { auth: false })
}

/**
 * Fetches the profile of the currently authenticated user.
 */
export function fetchCurrentUser(signal?: AbortSignal): Promise<User> {
    return apiClient.get<User>('/api/auth/me/', signal)
}
