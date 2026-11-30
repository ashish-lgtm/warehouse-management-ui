import type { ChangeEvent } from 'react'
import Badge from './Badge'
import Button from './Button'
import { ALL_ROLES, ROLE_LABELS } from '../utils/permissions'
import { displayName } from '../utils/formatters'
import type { Role, User } from '../types/auth'

interface UserRowProps {
    user: User
    isSelf: boolean
    busy: boolean
    onRoleChange: (user: User, role: Role) => void
    onResetPassword: (user: User) => void
    onToggleActive: (user: User) => void
}

/**
 * One row in the users table with an inline role selector and actions
 * for password reset and activation. Admins cannot demote or deactivate
 * themselves to avoid locking out the last administrator.
 */
export default function UserRow({ user, isSelf, busy, onRoleChange, onResetPassword, onToggleActive }: UserRowProps) {
    /**
     * Forwards a role change from the inline select.
     */
    function handleRoleChange(event: ChangeEvent<HTMLSelectElement>) {
        onRoleChange(user, event.target.value as Role)
    }

    return (
        <tr className={`hover:bg-surface-muted ${user.is_active ? '' : 'opacity-70'}`}>
            <td className="px-5 py-3">
                <p className="font-semibold text-ink">
                    {displayName(user)}
                    {isSelf ? <span className="ml-2 text-xs font-normal text-ink-muted">(you)</span> : null}
                </p>
                <p className="font-mono text-xs text-ink-muted">{user.username}</p>
            </td>
            <td className="px-5 py-3 text-ink-muted">{user.email || '—'}</td>
            <td className="px-5 py-3">
                <label className="sr-only" htmlFor={`role-${user.id}`}>
                    Role for {user.username}
                </label>
                <select
                    id={`role-${user.id}`}
                    value={user.role}
                    onChange={handleRoleChange}
                    disabled={busy || isSelf}
                    className="h-8 rounded-md border border-border-strong bg-surface px-2 text-sm text-ink transition-colors duration-150 hover:border-primary/50 hover:bg-surface-muted disabled:bg-surface-muted disabled:hover:border-border-strong"
                >
                    {ALL_ROLES.map((role) => (
                        <option key={role} value={role}>
                            {ROLE_LABELS[role]}
                        </option>
                    ))}
                </select>
            </td>
            <td className="px-5 py-3">
                {user.is_active ? <Badge tone="success">Active</Badge> : <Badge tone="neutral">Inactive</Badge>}
            </td>
            <td className="px-5 py-3">
                <div className="flex justify-end gap-2">
                    <Button variant="secondary" size="sm" icon="key" onClick={() => onResetPassword(user)} disabled={busy}>
                        Reset password
                    </Button>
                    <Button
                        variant={user.is_active ? 'ghost' : 'secondary'}
                        size="sm"
                        onClick={() => onToggleActive(user)}
                        disabled={busy || isSelf}
                        className={user.is_active ? 'text-danger hover:bg-danger-soft hover:text-danger' : ''}
                    >
                        {user.is_active ? 'Deactivate' : 'Activate'}
                    </Button>
                </div>
            </td>
        </tr>
    )
}
