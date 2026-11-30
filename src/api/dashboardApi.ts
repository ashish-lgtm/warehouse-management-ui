import { apiClient } from './apiClient'
import type { DashboardStats, OccupancyHistoryPoint } from '../types/dashboard'

/**
 * Fetches current occupancy totals for the auditor dashboard.
 */
export function fetchDashboardStats(signal?: AbortSignal): Promise<DashboardStats> {
    return apiClient.get<DashboardStats>('/api/dashboard/stats/', signal)
}

/**
 * Fetches daily occupied/free counts for the last 7 days.
 */
export function fetchOccupancyHistory(signal?: AbortSignal): Promise<OccupancyHistoryPoint[]> {
    return apiClient.get<OccupancyHistoryPoint[]>('/api/dashboard/history/', signal)
}
