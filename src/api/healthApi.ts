import { apiRequest } from './apiClient'

export interface HealthResponse {
    status: string
}

/**
 * Checks backend availability via the unauthenticated health endpoint.
 */
export function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
    return apiRequest<HealthResponse>('/health/', { signal, auth: false })
}
