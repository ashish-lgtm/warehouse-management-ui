import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'free' | 'occupied' | 'transfer' | 'primary' | 'danger' | 'success'

interface BadgeProps {
    tone?: BadgeTone
    children: ReactNode
    className?: string
}

const TONE_CLASSES: Record<BadgeTone, string> = {
    neutral: 'bg-surface-muted text-ink-muted border-border',
    free: 'bg-free-soft text-free border-free-border',
    occupied: 'bg-occupied-soft text-occupied border-occupied-border',
    transfer: 'bg-transfer-soft text-transfer border-transfer-border',
    primary: 'bg-primary-soft text-primary border-primary/30',
    danger: 'bg-danger-soft text-danger border-danger/30',
    success: 'bg-success-soft text-success border-success/30',
}

/**
 * Compact pill label. Always carries text so meaning never relies on colour alone.
 */
export default function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
        >
            {children}
        </span>
    )
}
