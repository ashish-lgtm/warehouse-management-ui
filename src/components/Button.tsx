import type { ButtonHTMLAttributes, ReactNode } from 'react'
import Spinner from './Spinner'
import Icon, { type IconName } from './Icon'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'accent'
export type ButtonSize = 'sm' | 'md'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    size?: ButtonSize
    loading?: boolean
    icon?: IconName
    children: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    primary:
        'bg-primary text-white border-transparent hover:bg-primary-hover hover:shadow-md hover:-translate-y-px active:translate-y-0 active:shadow-sm',
    accent:
        'bg-accent text-accent-ink border-transparent hover:brightness-95 hover:shadow-md hover:-translate-y-px active:translate-y-0 active:shadow-sm',
    secondary:
        'bg-surface text-ink border-border-strong hover:bg-surface-muted hover:border-primary/50 hover:shadow-sm hover:-translate-y-px active:translate-y-0',
    danger:
        'bg-danger text-white border-transparent hover:brightness-90 hover:shadow-md hover:-translate-y-px active:translate-y-0 active:shadow-sm',
    ghost:
        'bg-transparent text-ink-muted border-transparent hover:bg-surface-muted hover:text-ink hover:shadow-sm',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
    sm: 'h-8 px-3 text-sm gap-1.5',
    md: 'h-10 px-4 text-sm gap-2',
}

/**
 * Standard action button with visual variants, sizes, optional leading
 * icon and a loading state that disables the button and shows a spinner.
 * Hover lifts slightly and adds shadow so the affordance is obvious.
 */
export default function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    icon,
    disabled,
    className = '',
    type = 'button',
    children,
    ...rest
}: ButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={`inline-flex items-center justify-center rounded-md border font-semibold whitespace-nowrap transition-all duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:hover:brightness-100 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
            {...rest}
        >
            {loading ? <Spinner /> : icon ? <Icon name={icon} className="h-4 w-4" /> : null}
            {children}
        </button>
    )
}
