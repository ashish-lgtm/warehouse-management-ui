interface BatteryGaugeProps {
    percentage: number
}

/**
 * Returns the level band for a battery percentage.
 */
function batteryLevel(percentage: number): { label: string; bar: string; text: string } {
    if (percentage <= 20) {
        return { label: 'Critical', bar: 'bg-danger', text: 'text-danger' }
    }
    if (percentage <= 50) {
        return { label: 'Low', bar: 'bg-accent', text: 'text-warning' }
    }
    return { label: 'Good', bar: 'bg-success', text: 'text-success' }
}

/**
 * Battery-shaped meter with numeric percentage and a text level
 * (Good / Low / Critical) so the state is clear without colour.
 */
export default function BatteryGauge({ percentage }: BatteryGaugeProps) {
    const clamped = Math.max(0, Math.min(100, Math.round(percentage)))
    const level = batteryLevel(clamped)

    return (
        <div>
            <div className="flex items-baseline gap-3">
                <span className="font-mono text-5xl font-bold text-ink tabular-nums">{clamped}%</span>
                <span className={`text-sm font-bold uppercase ${level.text}`}>{level.label}</span>
            </div>
            <div className="mt-4 flex items-center">
                <div
                    role="meter"
                    aria-label="Battery level"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={clamped}
                    aria-valuetext={`${clamped}% — ${level.label}`}
                    className="relative h-10 flex-1 overflow-hidden rounded-md border-2 border-ink/70 bg-surface-muted p-1"
                >
                    <div className={`h-full rounded-sm transition-all ${level.bar}`} style={{ width: `${clamped}%` }} />
                </div>
                <div className="h-4 w-1.5 rounded-r-sm bg-ink/70" aria-hidden="true" />
            </div>
        </div>
    )
}
