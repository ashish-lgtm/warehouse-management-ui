import EmptyState from './EmptyState'
import UserRow from './UserRow'
import type { Role, User } from '../types/auth'

interface UserTableProps {
    users: User[]
    currentUserId: number | undefined
    busyUserId: number | null
    onRoleChange: (user: User, role: Role) => void
    onResetPassword: (user: User) => void
    onToggleActive: (user: User) => void
}

/**
 * Users list as a responsive, horizontally scrollable table.
 */
export default function UserTable({ users, currentUserId, busyUserId, onRoleChange, onResetPassword, onToggleActive }: UserTableProps) {
    if (users.length === 0) {
        return <EmptyState icon="users" title="No users found" />
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-border bg-surface-muted text-xs tracking-wide text-ink-muted uppercase">
                    <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">User</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Email</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Role</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                        <th scope="col" className="px-5 py-3 text-right font-semibold">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {users.map((user) => (
                        <UserRow
                            key={user.id}
                            user={user}
                            isSelf={user.id === currentUserId}
                            busy={busyUserId === user.id}
                            onRoleChange={onRoleChange}
                            onResetPassword={onResetPassword}
                            onToggleActive={onToggleActive}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}
