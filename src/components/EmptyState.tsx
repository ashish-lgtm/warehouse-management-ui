import type { ReactNode } from 'react'
import Icon, { type IconName } from './Icon'

interface EmptyStateProps {
    icon?: IconName
    title: string
    children?: ReactNode
}

/**
 * Centred placeholder shown when a list or panel has no content.
 */
export default function EmptyState({ icon = 'box', title, children }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-ink-subtle">
                <Icon name={icon} className="h-6 w-6" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink">{title}</p>
            {children ? <div className="mt-1 max-w-xs text-sm text-ink-muted">{children}</div> : null}
        </div>
    )
}
