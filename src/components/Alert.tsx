import type { ReactNode } from 'react'
import Icon, { type IconName } from './Icon'

export type AlertTone = 'success' | 'error' | 'info' | 'warning'

interface AlertProps {
    tone: AlertTone
    title?: string
    children?: ReactNode
    onDismiss?: () => void
    className?: string
}

const TONE_STYLES: Record<AlertTone, { box: string; icon: IconName; iconClass: string }> = {
    success: { box: 'bg-success-soft border-success/40', icon: 'check', iconClass: 'text-success' },
    error: { box: 'bg-danger-soft border-danger/40', icon: 'alert', iconClass: 'text-danger' },
    warning: { box: 'bg-warning-soft border-warning/40', icon: 'alert', iconClass: 'text-warning' },
    info: { box: 'bg-info-soft border-info/40', icon: 'info', iconClass: 'text-info' },
}

/**
 * Inline status banner for success, error, warning and info messages.
 * Errors use role="alert" so screen readers announce them immediately.
 */
export default function Alert({ tone, title, children, onDismiss, className = '' }: AlertProps) {
    const style = TONE_STYLES[tone]
    return (
        <div
            role={tone === 'error' ? 'alert' : 'status'}
            className={`flex items-start gap-3 rounded-md border px-4 py-3 text-sm ${style.box} ${className}`}
        >
            <Icon name={style.icon} className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconClass}`} />
            <div className="min-w-0 flex-1">
                {title ? <p className="font-semibold text-ink">{title}</p> : null}
                {children ? <div className="text-ink-muted">{children}</div> : null}
            </div>
            {onDismiss ? (
                <button
                    type="button"
                    onClick={onDismiss}
                    className="rounded p-0.5 text-ink-muted transition-all duration-150 hover:bg-surface-muted hover:text-ink hover:shadow-sm active:scale-95"
                    aria-label="Dismiss message"
                >
                    <Icon name="close" className="h-4 w-4" />
                </button>
            ) : null}
        </div>
    )
}
