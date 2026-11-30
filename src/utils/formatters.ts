/**
 * Formats an ISO timestamp as a short local date-time, e.g. "28 Nov 2026, 10:00".
 * Returns an em dash for missing or invalid input.
 */
export function formatDateTime(iso: string | null | undefined): string {
    if (!iso) {
        return '—'
    }
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) {
        return '—'
    }
    return date.toLocaleString(undefined, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}

/**
 * Formats a date string (YYYY-MM-DD or ISO) as a short day label, e.g. "Sat 28".
 */
export function formatShortDay(value: string): string {
    const date = new Date(value.length === 10 ? `${value}T00:00:00` : value)
    if (Number.isNaN(date.getTime())) {
        return value
    }
    return date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' })
}

/**
 * Formats a Date as a clock time with seconds, used for "last updated" labels.
 */
export function formatClockTime(date: Date | null): string {
    if (!date) {
        return '—'
    }
    return date.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    })
}

/**
 * Computes a whole-number percentage, guarding against division by zero.
 */
export function percent(part: number, total: number): number {
    if (total <= 0) {
        return 0
    }
    return Math.round((part / total) * 100)
}

/**
 * Builds a display name from first/last name, falling back to the username.
 */
export function displayName(user: { first_name?: string; last_name?: string; username: string }): string {
    const full = `${user.first_name ?? ''} ${user.last_name ?? ''}`.trim()
    return full || user.username
}
