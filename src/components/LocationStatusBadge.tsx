import Badge from './Badge'
import { STATUS_LABELS } from '../utils/locations'
import type { LocationStatus } from '../types/warehouse'

interface LocationStatusBadgeProps {
    status: LocationStatus
}

/**
 * Text badge for a location's status (Free / Occupied / Transfer).
 */
export default function LocationStatusBadge({ status }: LocationStatusBadgeProps) {
    return <Badge tone={status}>{STATUS_LABELS[status]}</Badge>
}
