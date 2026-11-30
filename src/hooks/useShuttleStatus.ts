import { fetchShuttle } from '../api/shuttleApi'
import { useResource } from './useResource'

export const SHUTTLE_POLL_INTERVAL_MS = 5000

/**
 * Polls the shuttle status every 5 seconds while the page is active.
 */
export function useShuttleStatus(intervalMs: number = SHUTTLE_POLL_INTERVAL_MS) {
    return useResource(fetchShuttle, { intervalMs })
}
