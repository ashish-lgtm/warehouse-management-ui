import Button from './Button'
import EmptyState from './EmptyState'
import LocationStatusBadge from './LocationStatusBadge'
import PalletDetails from './PalletDetails'
import { getLocationStatus } from '../utils/locations'
import type { Location } from '../types/warehouse'

interface LocationDetailsPanelProps {
    location: Location | null
    canOperate: boolean
    onUnload: (location: Location) => void
    onLoadHere: (location: Location) => void
    onClose: () => void
}

/**
 * Side panel describing the selected location.
 * - Occupied: pallet details and (for operators) an Unload action.
 * - Free: availability note and (for operators) a "Load here" shortcut.
 * - Transfer point: explains its role in the shuttle workflow.
 */
export default function LocationDetailsPanel({ location, canOperate, onUnload, onLoadHere, onClose }: LocationDetailsPanelProps) {
    if (!location) {
        return (
            <EmptyState icon="map" title="No location selected">
                Select a slot on the map to see its status and pallet details.
            </EmptyState>
        )
    }

    const status = getLocationStatus(location)

    return (
        <div aria-live="polite" data-testid="location-details">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">Location</p>
                    <p className="font-mono text-3xl font-bold text-ink">{location.code}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                        Column {location.column} · Row {location.row}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <LocationStatusBadge status={status} />
                    <Button variant="ghost" size="sm" onClick={onClose} aria-label="Clear selection">
                        Clear
                    </Button>
                </div>
            </div>

            {status === 'occupied' && location.pallet ? (
                <>
                    <PalletDetails pallet={location.pallet} />
                    {canOperate ? (
                        <Button variant="danger" icon="unload" className="mt-4 w-full" onClick={() => onUnload(location)}>
                            Unload pallet
                        </Button>
                    ) : null}
                </>
            ) : null}

            {status === 'occupied' && !location.pallet ? (
                <p className="text-sm text-ink-muted">This slot is marked occupied but no pallet details were returned.</p>
            ) : null}

            {status === 'free' ? (
                <>
                    <p className="rounded-md border border-free-border bg-free-soft px-3 py-2.5 text-sm text-ink">
                        This storage slot is <strong>free</strong> and can receive a pallet.
                    </p>
                    {canOperate ? (
                        <Button variant="primary" icon="load" className="mt-4 w-full" onClick={() => onLoadHere(location)}>
                            Load pallet here
                        </Button>
                    ) : null}
                </>
            ) : null}

            {status === 'transfer' ? (
                <p className="rounded-md border border-transfer-border bg-transfer-soft px-3 py-2.5 text-sm text-ink">
                    <strong>Transfer point.</strong> Pallets enter and leave the rack here; the shuttle moves them
                    between A1 and storage slots. It is never used for storage.
                </p>
            ) : null}
        </div>
    )
}
