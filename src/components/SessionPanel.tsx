import Icon from './Icon'
import { ROLE_LABELS } from '../utils/permissions'
import { displayName } from '../utils/formatters'
import type { User } from '../types/auth'

interface SessionPanelProps {
    user: User
    onLogout: () => void
}

/**
 * Sidebar footer showing the signed-in user, their role and a logout button.
 */
export default function SessionPanel({ user, onLogout }: SessionPanelProps) {
    const initials = displayName(user)
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

    return (
        <div className="rounded-md bg-chrome-raised p-3">
            <div className="flex items-center gap-3">
                <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-chrome font-mono text-xs font-bold text-accent"
                    aria-hidden="true"
                >
                    {initials}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-chrome-ink-strong">{displayName(user)}</p>
                    <p className="text-xs text-chrome-ink">{ROLE_LABELS[user.role] ?? user.role}</p>
                </div>
            </div>
            <button
                type="button"
                onClick={onLogout}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-chrome-ink/30 px-3 py-2 text-sm font-medium text-chrome-ink transition-all duration-150 hover:-translate-y-px hover:border-accent/50 hover:bg-chrome hover:text-chrome-ink-strong hover:shadow-sm active:translate-y-0"
            >
                <Icon name="logout" className="h-4 w-4" />
                Logout
            </button>
        </div>
    )
}
