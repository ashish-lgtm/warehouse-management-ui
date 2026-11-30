import { percent } from '../utils/formatters'

interface OccupancyBarProps {
    occupied: number
    free: number
}

/**
 * Horizontal utilisation bar with explicit "occupied / free" counts and
 * a percentage, exposed to assistive tech as a meter.
 */
export default function OccupancyBar({ occupied, free }: OccupancyBarProps) {
    const total = occupied + free
    const utilisation = percent(occupied, total)

    return (
        <div>
            <div className="mb-1.5 flex items-baseline justify-between text-xs">
                <span className="font-semibold text-ink">
                    {utilisation}% utilised
                </span>
                <span className="text-ink-muted">
                    <span className="font-semibold text-occupied">{occupied} occupied</span> ·{' '}
                    <span className="font-semibold text-free">{free} free</span>
                </span>
            </div>
            <div
                role="meter"
                aria-label="Storage utilisation"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={utilisation}
                aria-valuetext={`${utilisation}% utilised, ${occupied} occupied, ${free} free`}
                className="flex h-2.5 overflow-hidden rounded-full bg-free-soft"
            >
                <div className="h-full bg-occupied transition-all" style={{ width: `${utilisation}%` }} />
            </div>
        </div>
    )
}
