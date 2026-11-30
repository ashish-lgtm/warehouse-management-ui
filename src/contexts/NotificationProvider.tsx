import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import {
    NotificationContext,
    type Notification,
    type NotificationContextValue,
    type NotificationTone,
} from './NotificationContext'

const AUTO_DISMISS_MS = 5000

interface NotificationProviderProps {
    children: ReactNode
}

/**
 * Holds the queue of toast notifications shown after user actions.
 * Success/info toasts auto-dismiss; errors and warnings stay until closed.
 */
export default function NotificationProvider({ children }: NotificationProviderProps) {
    const [notifications, setNotifications] = useState<Notification[]>([])
    const nextId = useRef(1)

    /**
     * Removes a notification from the queue by id.
     */
    const dismiss = useCallback((id: number) => {
        setNotifications((current) => current.filter((item) => item.id !== id))
    }, [])

    /**
     * Adds a notification and schedules auto-dismissal for non-error tones.
     */
    const notify = useCallback(
        (tone: NotificationTone, title: string, message?: string) => {
            const id = nextId.current++
            setNotifications((current) => [...current.slice(-3), { id, tone, title, message }])
            if (tone === 'success' || tone === 'info') {
                window.setTimeout(() => dismiss(id), AUTO_DISMISS_MS)
            }
        },
        [dismiss],
    )

    const value = useMemo<NotificationContextValue>(
        () => ({ notifications, notify, dismiss }),
        [notifications, notify, dismiss],
    )

    return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}
