import { useMemo } from 'react'
import { fetchLocations } from '../api/warehouseApi'
import { useResource, type ResourceState } from './useResource'
import type { Location } from '../types/warehouse'

export const WAREHOUSE_POLL_INTERVAL_MS = 5000

export interface WarehousePollingState extends Omit<ResourceState<Location[]>, 'data'> {
    locations: Location[]
}

/**
 * Polls warehouse locations every 5 seconds while the page is mounted
 * and the tab is visible. Returns an always-defined `locations` array.
 */
export function useWarehousePolling(intervalMs: number = WAREHOUSE_POLL_INTERVAL_MS): WarehousePollingState {
    const { data, ...rest } = useResource(fetchLocations, { intervalMs })
    const locations = useMemo(() => data ?? [], [data])
    return { locations, ...rest }
}
