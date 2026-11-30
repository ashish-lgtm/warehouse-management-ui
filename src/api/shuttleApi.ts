import { apiClient } from './apiClient'
import type { ShuttleStatus } from '../types/shuttle'

/**
 * Fetches the shuttle's identifier, current status and battery level.
 */
export function fetchShuttle(signal?: AbortSignal): Promise<ShuttleStatus> {
    return apiClient.get<ShuttleStatus>('/api/shuttle/', signal)
}
