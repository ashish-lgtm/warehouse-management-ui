import { useContext } from 'react'
import { NotificationContext, type NotificationContextValue } from '../contexts/NotificationContext'

/**
 * Returns the notification API used to show success/error toasts.
 * Throws if used outside of NotificationProvider.
 */
export function useNotify(): NotificationContextValue {
    const context = useContext(NotificationContext)
    if (!context) {
        throw new Error('useNotify must be used within a NotificationProvider')
    }
    return context
}
