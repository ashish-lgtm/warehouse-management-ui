import type { Pallet } from './warehouse'

/**
 * Active pallet row returned by GET /api/dashboard/stats/.
 * Includes the storage location code where the pallet currently sits.
 */
export interface ActivePallet extends Pallet {
    location: string | null
}

/**
 * Current occupancy snapshot from GET /api/dashboard/stats/.
 * `active_pallets` is the full list of stored pallets (not a count).
 */
export interface DashboardStats {
    occupied: number
    free: number
    total_storage: number
    active_pallets: ActivePallet[]
}

/**
 * One day of occupancy history from GET /api/dashboard/history/.
 */
export interface OccupancyHistoryPoint {
    date: string
    occupied: number
    free: number
}
