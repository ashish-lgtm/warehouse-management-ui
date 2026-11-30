import { useEffect, useId, useRef, type MouseEvent, type ReactNode, type SyntheticEvent } from 'react'
import Icon from './Icon'

interface ModalProps {
    open: boolean
    title: string
    description?: string
    onClose: () => void
    children: ReactNode
    footer?: ReactNode
    size?: 'sm' | 'md' | 'lg'
}

const SIZE_CLASSES = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-lg',
    lg: 'sm:max-w-2xl',
}

/**
 * Accessible modal dialog built on the native <dialog> element, which
 * provides focus trapping, Escape-to-close and an inert background.
 * Renders as a bottom sheet on small screens and a centred card on larger ones.
 */
export default function Modal({ open, title, description, onClose, children, footer, size = 'md' }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const titleId = useId()
    const descriptionId = useId()

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) {
            return
        }
        if (open && !dialog.open) {
            dialog.showModal()
        } else if (!open && dialog.open) {
            dialog.close()
        }
    }, [open])

    /**
     * Closes the dialog when the backdrop (the dialog element itself) is clicked.
     */
    function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
        if (event.target === event.currentTarget) {
            onClose()
        }
    }

    /**
     * Intercepts the native cancel (Escape) so React state stays the source of truth.
     */
    function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
        event.preventDefault()
        onClose()
    }

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            onCancel={handleCancel}
            onClick={handleBackdropClick}
            className={`m-0 mt-auto w-full max-w-none rounded-t-xl border border-border bg-surface p-0 text-ink shadow-2xl backdrop:bg-chrome/60 sm:m-auto sm:rounded-xl ${SIZE_CLASSES[size]}`}
        >
            {open ? (
                <div className="flex max-h-[90vh] flex-col">
                    <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
                        <div>
                            <h2 id={titleId} className="text-lg font-semibold text-ink">
                                {title}
                            </h2>
                            {description ? (
                                <p id={descriptionId} className="mt-0.5 text-sm text-ink-muted">
                                    {description}
                                </p>
                            ) : null}
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-md p-1.5 text-ink-muted transition-all duration-150 hover:bg-surface-muted hover:text-ink hover:shadow-sm active:scale-95"
                            aria-label="Close dialog"
                        >
                            <Icon name="close" className="h-5 w-5" />
                        </button>
                    </header>
                    <div className="overflow-y-auto px-5 py-4">{children}</div>
                    {footer ? (
                        <footer className="flex flex-col-reverse gap-2 border-t border-border bg-surface-muted px-5 py-3 sm:flex-row sm:justify-end">
                            {footer}
                        </footer>
                    ) : null}
                </div>
            ) : null}
        </dialog>
    )
}
