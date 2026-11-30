import Badge, { type BadgeTone } from './Badge'

interface ShuttleStatusBadgeProps {
    status: string
}

/**
 * Maps a free-form shuttle status string to a badge tone.
 */
function toneForStatus(status: string): BadgeTone {
    const normalised = status.toLowerCase()
    if (/(error|fault|offline|fail)/.test(normalised)) {
        return 'danger'
    }
    if (/(charg|maint)/.test(normalised)) {
        return 'transfer'
    }
    if (/(idle|ready|available)/.test(normalised)) {
        return 'success'
    }
    if (/(busy|moving|load|unload|transit|active)/.test(normalised)) {
        return 'primary'
    }
    return 'neutral'
}

/**
 * Text badge for the shuttle status, e.g. "Idle", "Moving", "Charging".
 */
export default function ShuttleStatusBadge({ status }: ShuttleStatusBadgeProps) {
    const label = status.replace(/_/g, ' ')
    return (
        <Badge tone={toneForStatus(status)} className="px-3 py-1 text-sm capitalize">
            {label}
        </Badge>
    )
}
