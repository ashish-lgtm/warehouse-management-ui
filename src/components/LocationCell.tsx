import Icon from './Icon'
import { getLocationStatus, STATUS_LABELS } from '../utils/locations'
import type { Location, LocationStatus } from '../types/warehouse'

interface LocationCellProps {
    location: Location
    selected: boolean
    onSelect: (location: Location) => void
}

const STATUS_CLASSES: Record<LocationStatus, string> = {
    free: 'bg-free-soft border-free-border text-free hover:border-free hover:bg-free/15 hover:shadow-md hover:-translate-y-0.5 hover:z-10',
    occupied:
        'bg-occupied-soft pattern-occupied border-occupied-border text-occupied hover:border-occupied hover:bg-occupied/15 hover:shadow-md hover:-translate-y-0.5 hover:z-10',
    transfer:
        'bg-transfer-soft pattern-transfer border-transfer-border border-dashed text-transfer hover:border-transfer hover:bg-transfer/15 hover:shadow-md hover:-translate-y-0.5 hover:z-10',
}

/**
 * One storage slot on the warehouse map.
 * Status is communicated four ways: background colour, pattern
 * (hatched = occupied, hazard stripes = transfer), a text label and,
 * for occupied cells, the pallet number. Fully keyboard operable.
 */
export default function LocationCell({ location, selected, onSelect }: LocationCellProps) {
    const status = getLocationStatus(location)
    const label = STATUS_LABELS[status]
    const palletNumber = location.pallet?.pallet_number

    const accessibleName = [
        `Location ${location.code}`,
        status === 'transfer' ? 'transfer point' : label.toLowerCase(),
        palletNumber ? `pallet ${palletNumber}` : null,
    ]
        .filter(Boolean)
        .join(', ')

    return (
        <button
            type="button"
            onClick={() => onSelect(location)}
            aria-pressed={selected}
            aria-label={accessibleName}
            data-testid={`location-${location.code}`}
            data-status={status}
            className={`relative flex aspect-square min-h-14 w-full cursor-pointer flex-col justify-between rounded-md border-2 p-1 text-left transition-all duration-150 ease-out active:translate-y-0 active:shadow-sm sm:p-2.5 ${STATUS_CLASSES[status]} ${
                selected ? 'ring-4 ring-primary/40 ring-offset-1 ring-offset-surface shadow-md' : ''
            }`}
        >
            <span className="flex items-start justify-between gap-1">
                <span className="font-mono text-sm font-bold text-ink sm:text-lg">{location.code}</span>
                {status === 'occupied' ? <Icon name="box" className="hidden h-4 w-4 sm:block" /> : null}
                {status === 'transfer' ? <Icon name="shuttle" className="hidden h-4 w-4 sm:block" /> : null}
            </span>
            <span className="min-w-0">
                <span className="block truncate text-[9px] font-bold tracking-tight uppercase sm:text-xs sm:tracking-wide">{label}</span>
                {palletNumber ? (
                    <span className="hidden truncate font-mono text-[11px] text-ink-muted sm:block">{palletNumber}</span>
                ) : null}
            </span>
        </button>
    )
}
