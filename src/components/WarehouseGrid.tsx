import { Fragment, useMemo } from 'react'
import EmptyGridCell from './EmptyGridCell'
import LocationCell from './LocationCell'
import { GRID_COLUMNS, GRID_ROWS, indexLocations, locationCode } from '../utils/locations'
import type { Location } from '../types/warehouse'

interface WarehouseGridProps {
    locations: Location[]
    selectedCode: string | null
    onSelect: (location: Location) => void
}

/**
 * 5×5 rack map. Columns A–E run left to right, rows 1–5 top to bottom,
 * with axis labels on both edges. Positions missing from the API render
 * as neutral placeholders so the layout never shifts.
 */
export default function WarehouseGrid({ locations, selectedCode, onSelect }: WarehouseGridProps) {
    const byCode = useMemo(() => indexLocations(locations), [locations])

    return (
        <div role="region" aria-label="Warehouse map" data-testid="warehouse-grid" className="w-full">
            <div className="grid grid-cols-[1rem_repeat(5,minmax(0,1fr))] gap-1 sm:grid-cols-[2rem_repeat(5,minmax(0,1fr))] sm:gap-3">
                <span aria-hidden="true" />
                {GRID_COLUMNS.map((column) => (
                    <span
                        key={column}
                        aria-hidden="true"
                        className="text-center font-mono text-xs font-bold tracking-widest text-ink-muted sm:text-sm"
                    >
                        {column}
                    </span>
                ))}
                {GRID_ROWS.map((row) => (
                    <Fragment key={row}>
                        <span
                            aria-hidden="true"
                            className="flex items-center justify-center font-mono text-xs font-bold text-ink-muted sm:text-sm"
                        >
                            {row}
                        </span>
                        {GRID_COLUMNS.map((column) => {
                            const code = locationCode(column, row)
                            const location = byCode.get(code)
                            return location ? (
                                <LocationCell
                                    key={code}
                                    location={location}
                                    selected={selectedCode === code}
                                    onSelect={onSelect}
                                />
                            ) : (
                                <EmptyGridCell key={code} code={code} />
                            )
                        })}
                    </Fragment>
                ))}
            </div>
        </div>
    )
}
