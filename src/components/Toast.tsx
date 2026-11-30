import Alert from './Alert'
import type { Notification } from '../contexts/NotificationContext'

interface ToastProps {
    notification: Notification
    onDismiss: (id: number) => void
}

/**
 * A single floating notification rendered as a dismissible Alert.
 */
export default function Toast({ notification, onDismiss }: ToastProps) {
    return (
        <Alert
            tone={notification.tone}
            title={notification.title}
            onDismiss={() => onDismiss(notification.id)}
            className="pointer-events-auto bg-surface shadow-lg"
        >
            {notification.message}
        </Alert>
    )
}
