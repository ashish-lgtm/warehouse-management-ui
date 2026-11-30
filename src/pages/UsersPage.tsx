import { useState } from 'react'
import Alert from '../components/Alert'
import Button from '../components/Button'
import Card from '../components/Card'
import ConfirmDialog from '../components/ConfirmDialog'
import CreateUserDialog from '../components/CreateUserDialog'
import PageHeader from '../components/PageHeader'
import ResetPasswordDialog from '../components/ResetPasswordDialog'
import Spinner from '../components/Spinner'
import UserTable from '../components/UserTable'
import { updateUser } from '../api/usersApi'
import { getErrorMessage } from '../api/ApiError'
import { useAuth } from '../hooks/useAuth'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useNotify } from '../hooks/useNotify'
import { useUsers } from '../hooks/useUsers'
import { ROLE_LABELS } from '../utils/permissions'
import type { Role, User } from '../types/auth'
import type { UpdateUserRequest } from '../types/user'

/**
 * Admin user management: list accounts, create users, change roles,
 * reset passwords and activate/deactivate accounts.
 */
export default function UsersPage() {
    useDocumentTitle('Users')
    const { user: currentUser } = useAuth()
    const { notify } = useNotify()
    const { data: users, loading, error, reload } = useUsers()

    const [createOpen, setCreateOpen] = useState(false)
    const [resetTarget, setResetTarget] = useState<User | null>(null)
    const [deactivateTarget, setDeactivateTarget] = useState<User | null>(null)
    const [busyUserId, setBusyUserId] = useState<number | null>(null)

    /**
     * Applies a partial update to a user, reporting success or failure.
     */
    async function applyUpdate(target: User, changes: UpdateUserRequest, successTitle: string, successMessage: string) {
        setBusyUserId(target.id)
        try {
            await updateUser(target.id, changes)
            notify('success', successTitle, successMessage)
            await reload()
        } catch (caught) {
            notify('error', 'Update failed', getErrorMessage(caught))
        } finally {
            setBusyUserId(null)
        }
    }

    /**
     * Changes a user's role.
     */
    function handleRoleChange(target: User, role: Role) {
        void applyUpdate(target, { role }, 'Role updated', `${target.username} is now ${ROLE_LABELS[role]}.`)
    }

    /**
     * Activates immediately, or asks for confirmation before deactivating.
     */
    function handleToggleActive(target: User) {
        if (target.is_active) {
            setDeactivateTarget(target)
        } else {
            void applyUpdate(target, { is_active: true }, 'User activated', `${target.username} can sign in again.`)
        }
    }

    /**
     * Deactivates the confirmed user.
     */
    async function confirmDeactivate() {
        if (!deactivateTarget) {
            return
        }
        const target = deactivateTarget
        await applyUpdate(target, { is_active: false }, 'User deactivated', `${target.username} can no longer sign in.`)
        setDeactivateTarget(null)
    }

    /**
     * Closes the create dialog and refreshes after a user is created.
     */
    function handleCreated(created: User) {
        setCreateOpen(false)
        notify('success', 'User created', `${created.username} (${ROLE_LABELS[created.role] ?? created.role}) was added.`)
        void reload()
    }

    /**
     * Closes the reset dialog after a successful password reset.
     */
    function handlePasswordReset(target: User) {
        setResetTarget(null)
        notify('success', 'Password reset', `A new password was set for ${target.username}.`)
    }

    const list = users ?? []
    const activeCount = list.filter((item) => item.is_active).length

    return (
        <>
            <PageHeader
                title="Users"
                subtitle="Manage operator accounts and their access levels."
                actions={
                    <Button icon="plus" onClick={() => setCreateOpen(true)}>
                        New user
                    </Button>
                }
            />

            {error ? (
                <Alert tone="error" title="Could not load users" className="mb-4">
                    {error}
                </Alert>
            ) : null}

            <Card
                title="Accounts"
                subtitle={users ? `${list.length} total · ${activeCount} active` : undefined}
                bodyClassName=""
            >
                {loading && !users ? (
                    <div className="flex justify-center py-12">
                        <Spinner className="h-6 w-6 text-primary" label="Loading users" />
                    </div>
                ) : (
                    <UserTable
                        users={list}
                        currentUserId={currentUser?.id}
                        busyUserId={busyUserId}
                        onRoleChange={handleRoleChange}
                        onResetPassword={setResetTarget}
                        onToggleActive={handleToggleActive}
                    />
                )}
            </Card>

            <CreateUserDialog open={createOpen} onClose={() => setCreateOpen(false)} onCreated={handleCreated} />
            <ResetPasswordDialog user={resetTarget} onClose={() => setResetTarget(null)} onReset={handlePasswordReset} />
            <ConfirmDialog
                open={deactivateTarget !== null}
                title="Deactivate user?"
                confirmLabel="Deactivate"
                busy={busyUserId !== null && busyUserId === deactivateTarget?.id}
                onConfirm={() => void confirmDeactivate()}
                onCancel={() => setDeactivateTarget(null)}
            >
                <strong className="text-ink">{deactivateTarget?.username}</strong> will be signed out and unable to
                sign in until reactivated.
            </ConfirmDialog>
        </>
    )
}
