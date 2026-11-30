import Icon from './Icon'
import { useTheme } from '../hooks/useTheme'

interface ThemeToggleProps {
    /** Visual style for chrome (sidebar) vs surface (login / main). */
    variant?: 'chrome' | 'surface'
    className?: string
}

/**
 * Button that switches between light and dark themes.
 * Shows the action that will happen next (moon in light, sun in dark).
 */
export default function ThemeToggle({ variant = 'surface', className = '' }: ThemeToggleProps) {
    const { theme, toggleTheme } = useTheme()
    const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    const icon = theme === 'dark' ? 'sun' : 'moon'

    const variantClasses =
        variant === 'chrome'
            ? 'border-chrome-ink/30 text-chrome-ink hover:border-accent/60 hover:bg-chrome-raised hover:text-chrome-ink-strong hover:shadow-sm'
            : 'border-border bg-surface text-ink-muted hover:border-primary/50 hover:bg-surface-muted hover:text-ink hover:shadow-sm'

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className={`inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 ${variantClasses} ${className}`}
            aria-label={nextLabel}
            title={nextLabel}
        >
            <Icon name={icon} className="h-4 w-4" />
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
    )
}
