import { apiClient } from './apiClient'
import type { LoadPalletRequest, Location, UnloadPalletRequest } from '../types/warehouse'

/**
 * Fetches all 25 warehouse locations with their occupancy and pallet data.
 */
export function fetchLocations(signal?: AbortSignal): Promise<Location[]> {
    return apiClient.get<Location[]>('/api/warehouse/locations/', signal)
}

/**
 * Fetches a single location by its code (e.g. "B2").
 */
export function fetchLocation(code: string, signal?: AbortSignal): Promise<Location> {
    return apiClient.get<Location>(`/api/warehouse/locations/${encodeURIComponent(code)}/`, signal)
}

/**
 * Loads a new pallet into a free storage location.
 */
export function loadPallet(request: LoadPalletRequest): Promise<unknown> {
    return apiClient.post<unknown>('/api/warehouse/load/', request)
}

/**
 * Unloads the pallet stored at the given location.
 */
export function unloadPallet(request: UnloadPalletRequest): Promise<unknown> {
    return apiClient.post<unknown>('/api/warehouse/unload/', request)
}
