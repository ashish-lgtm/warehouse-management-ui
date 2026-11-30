import LoadPalletForm from './LoadPalletForm'
import Modal from './Modal'
import type { Location } from '../types/warehouse'

interface LoadPalletDialogProps {
    open: boolean
    locations: Location[]
    initialDestination?: string
    onClose: () => void
    onLoaded: (destination: string) => void
}

/**
 * Modal wrapper around LoadPalletForm. The form remounts on each open
 * (keyed by destination) so it always starts clean.
 */
export default function LoadPalletDialog({ open, locations, initialDestination, onClose, onLoaded }: LoadPalletDialogProps) {
    return (
        <Modal
            open={open}
            title="Load pallet"
            description="Register an inbound pallet and choose a free storage slot."
            onClose={onClose}
            size="lg"
        >
            {open ? (
                <LoadPalletForm
                    key={initialDestination ?? 'none'}
                    locations={locations}
                    initialDestination={initialDestination}
                    onLoaded={onLoaded}
                    onCancel={onClose}
                />
            ) : null}
        </Modal>
    )
}
