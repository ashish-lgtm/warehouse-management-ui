import Icon from './Icon'
import { formatClockTime } from '../utils/formatters'

interface LiveIndicatorProps {
    lastUpdated: Date | null
    refreshing: boolean
    hasError: boolean
    intervalSeconds: number
    onRefresh: () => void
}

/**
 * Shows polling health: a live/offline label, the last update time and a
 * manual refresh button. Status is conveyed by text, not just the dot colour.
 */
export default function LiveIndicator({ lastUpdated, refreshing, hasError, intervalSeconds, onRefresh }: LiveIndicatorProps) {
    return (
        <div className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 font-semibold">
                <span
                    className={`h-2 w-2 rounded-full ${hasError ? 'bg-danger' : 'bg-success'} ${refreshing ? 'animate-pulse' : ''}`}
                    aria-hidden="true"
                />
                <span className={hasError ? 'text-danger' : 'text-success'}>{hasError ? 'Offline' : 'Live'}</span>
            </span>
            <span className="hidden sm:inline">
                Updated {formatClockTime(lastUpdated)} · every {intervalSeconds}s
            </span>
            <button
                type="button"
                onClick={onRefresh}
                className="rounded p-1 text-ink-muted transition-all duration-150 hover:bg-surface-muted hover:text-ink hover:shadow-sm active:scale-95"
                aria-label="Refresh now"
            >
                <Icon name="refresh" className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
        </div>
    )
}
