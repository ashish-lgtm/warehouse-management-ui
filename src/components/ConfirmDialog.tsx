import type { ReactNode } from 'react'
import Modal from './Modal'
import Button, { type ButtonVariant } from './Button'

interface ConfirmDialogProps {
    open: boolean
    title: string
    children: ReactNode
    confirmLabel: string
    confirmVariant?: ButtonVariant
    busy?: boolean
    onConfirm: () => void
    onCancel: () => void
}

/**
 * Yes/no confirmation dialog for destructive or significant actions.
 */
export default function ConfirmDialog({
    open,
    title,
    children,
    confirmLabel,
    confirmVariant = 'danger',
    busy = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <Modal
            open={open}
            title={title}
            onClose={onCancel}
            size="sm"
            footer={
                <>
                    <Button variant="secondary" onClick={onCancel} disabled={busy}>
                        Cancel
                    </Button>
                    <Button variant={confirmVariant} onClick={onConfirm} loading={busy}>
                        {confirmLabel}
                    </Button>
                </>
            }
        >
            <div className="text-sm text-ink-muted">{children}</div>
        </Modal>
    )
}
