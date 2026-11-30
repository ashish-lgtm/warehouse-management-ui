import { apiClient } from './apiClient'
import type { User } from '../types/auth'
import type { CreateUserRequest, ResetPasswordRequest, UpdateUserRequest } from '../types/user'

/**
 * Normalises list responses that may be a plain array or a paginated
 * `{ results: [] }` envelope.
 */
function unwrapList<T>(data: T[] | { results: T[] }): T[] {
    return Array.isArray(data) ? data : data.results
}

/**
 * Fetches all user accounts (admin only).
 */
export async function fetchUsers(signal?: AbortSignal): Promise<User[]> {
    const data = await apiClient.get<User[] | { results: User[] }>('/api/users/', signal)
    return unwrapList(data)
}

/**
 * Creates a new user account with the given role and initial password.
 */
export function createUser(request: CreateUserRequest): Promise<User> {
    return apiClient.post<User>('/api/users/', request)
}

/**
 * Partially updates a user (role, profile fields or active flag).
 */
export function updateUser(id: number, request: UpdateUserRequest): Promise<User> {
    return apiClient.patch<User>(`/api/users/${id}/`, request)
}

/**
 * Soft-deletes a user account (backend sets is_active=false, returns 204).
 * Prefer updateUser({ is_active: false }) from the Users UI so activate/deactivate share one path.
 */
export function deleteUser(id: number): Promise<void> {
    return apiClient.delete(`/api/users/${id}/`)
}

/**
 * Sets a new password for the given user.
 */
export function resetUserPassword(id: number, request: ResetPasswordRequest): Promise<unknown> {
    return apiClient.post<unknown>(`/api/users/${id}/reset-password/`, request)
}
