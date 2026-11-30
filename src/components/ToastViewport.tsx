import Toast from './Toast'
import { useNotify } from '../hooks/useNotify'

/**
 * Fixed stack of toast notifications (top-right on desktop, top on mobile).
 * The container is a polite live region so new toasts are announced.
 */
export default function ToastViewport() {
    const { notifications, dismiss } = useNotify()
    return (
        <div
            aria-live="polite"
            className="pointer-events-none fixed inset-x-3 top-3 z-50 flex flex-col gap-2 sm:inset-x-auto sm:right-4 sm:top-4 sm:w-96"
        >
            {notifications.map((notification) => (
                <Toast key={notification.id} notification={notification} onDismiss={dismiss} />
            ))}
        </div>
    )
}
