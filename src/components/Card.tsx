import type { ReactNode } from 'react'

interface CardProps {
    title?: string
    subtitle?: string
    actions?: ReactNode
    children: ReactNode
    className?: string
    bodyClassName?: string
}

/**
 * Bordered white surface used to group page content, with an optional
 * header containing a title, subtitle and actions.
 */
export default function Card({ title, subtitle, actions, children, className = '', bodyClassName = 'p-5' }: CardProps) {
    return (
        <section className={`rounded-lg border border-border bg-surface shadow-sm ${className}`}>
            {title ? (
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
                    <div>
                        <h2 className="text-sm font-semibold tracking-wide text-ink uppercase">{title}</h2>
                        {subtitle ? <p className="mt-0.5 text-xs text-ink-muted">{subtitle}</p> : null}
                    </div>
                    {actions}
                </header>
            ) : null}
            <div className={bodyClassName}>{children}</div>
        </section>
    )
}
