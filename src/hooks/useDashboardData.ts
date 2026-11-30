import { fetchDashboardStats, fetchOccupancyHistory } from '../api/dashboardApi'
import { fetchLocations } from '../api/warehouseApi'
import { useResource } from './useResource'
import type { DashboardStats, OccupancyHistoryPoint } from '../types/dashboard'
import type { Location } from '../types/warehouse'

export const DASHBOARD_POLL_INTERVAL_MS = 30000

export interface DashboardData {
    stats: DashboardStats
    history: OccupancyHistoryPoint[]
    locations: Location[]
}

/**
 * Fetches stats, 7-day history and locations in parallel for the dashboard.
 */
async function fetchDashboardData(signal: AbortSignal): Promise<DashboardData> {
    const [stats, history, locations] = await Promise.all([
        fetchDashboardStats(signal),
        fetchOccupancyHistory(signal),
        fetchLocations(signal),
    ])
    return { stats, history, locations }
}

/**
 * Loads all auditor dashboard data and refreshes it every 30 seconds.
 */
export function useDashboardData() {
    return useResource(fetchDashboardData, { intervalMs: DASHBOARD_POLL_INTERVAL_MS })
}
