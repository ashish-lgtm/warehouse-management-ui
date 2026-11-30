import type { Location, LocationStatus } from '../types/warehouse'

export const GRID_COLUMNS = ['A', 'B', 'C', 'D', 'E'] as const
export const GRID_ROWS = [1, 2, 3, 4, 5] as const
export const TRANSFER_POINT_CODE = 'A1'

export const STATUS_LABELS: Record<LocationStatus, string> = {
    free: 'Free',
    occupied: 'Occupied',
    transfer: 'Transfer',
}

/**
 * Derives the display status of a location.
 * The transfer point always reports "transfer" regardless of occupancy.
 */
export function getLocationStatus(location: Location): LocationStatus {
    if (location.is_transfer_point) {
        return 'transfer'
    }
    return location.is_occupied ? 'occupied' : 'free'
}

/**
 * Builds the code for a grid position, e.g. ("B", 3) → "B3".
 */
export function locationCode(column: string, row: number): string {
    return `${column}${row}`
}

/**
 * Indexes locations by their code for O(1) grid lookups.
 */
export function indexLocations(locations: Location[]): Map<string, Location> {
    return new Map(locations.map((location) => [location.code.toUpperCase(), location]))
}

/**
 * Returns storage locations that can receive a pallet
 * (not the transfer point and not occupied), sorted by code.
 */
export function getFreeStorageLocations(locations: Location[]): Location[] {
    return locations
        .filter((location) => !location.is_transfer_point && !location.is_occupied)
        .sort(compareLocations)
}

/**
 * Returns occupied storage locations that hold a pallet, sorted by code.
 */
export function getOccupiedLocations(locations: Location[]): Location[] {
    return locations
        .filter((location) => location.is_occupied && location.pallet !== null)
        .sort(compareLocations)
}

/**
 * Orders locations by column letter, then row number (A1, A2 … E5).
 */
export function compareLocations(a: Location, b: Location): number {
    if (a.column !== b.column) {
        return String(a.column).localeCompare(String(b.column))
    }
    return a.row - b.row
}
