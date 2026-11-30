import { useState, type FormEvent } from 'react'
import Alert from './Alert'
import Button from './Button'
import Modal from './Modal'
import TextField from './TextField'
import { resetUserPassword } from '../api/usersApi'
import { ApiError, getErrorMessage } from '../api/ApiError'
import type { User } from '../types/auth'

interface ResetPasswordDialogProps {
    user: User | null
    onClose: () => void
    onReset: (user: User) => void
}

const MIN_PASSWORD_LENGTH = 8

/**
 * Modal form for an admin to set a new password for a user.
 * Requires the password to be typed twice and meet the minimum length.
 */
export default function ResetPasswordDialog({ user, onClose, onReset }: ResetPasswordDialogProps) {
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [fieldError, setFieldError] = useState<string | undefined>()
    const [submitting, setSubmitting] = useState(false)

    /**
     * Clears the form and closes the dialog.
     */
    function handleClose() {
        setPassword('')
        setConfirm('')
        setError(null)
        setFieldError(undefined)
        onClose()
    }

    /**
     * Validates the two entries and submits the reset request.
     */
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!user) {
            return
        }
        setError(null)
        if (password.length < MIN_PASSWORD_LENGTH) {
            setFieldError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`)
            return
        }
        if (password !== confirm) {
            setFieldError('Passwords do not match.')
            return
        }
        setSubmitting(true)
        try {
            await resetUserPassword(user.id, { password })
            setPassword('')
            setConfirm('')
            onReset(user)
        } catch (caught) {
            if (caught instanceof ApiError && caught.fieldErrors.password?.length) {
                setFieldError(caught.fieldErrors.password.join(' '))
            }
            setError(getErrorMessage(caught))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Modal
            open={user !== null}
            title="Reset password"
            description={user ? `Set a new password for ${user.username}.` : undefined}
            onClose={handleClose}
            size="sm"
        >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4" aria-label="Reset password">
                {error ? <Alert tone="error">{error}</Alert> : null}
                <TextField
                    label="New password"
                    type="password"
                    value={password}
                    onChange={(event) => {
                        setPassword(event.target.value)
                        setFieldError(undefined)
                    }}
                    error={fieldError}
                    hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
                    autoComplete="new-password"
                    required
                />
                <TextField
                    label="Confirm password"
                    type="password"
                    value={confirm}
                    onChange={(event) => {
                        setConfirm(event.target.value)
                        setFieldError(undefined)
                    }}
                    autoComplete="new-password"
                    required
                />
                <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                    <Button variant="secondary" onClick={handleClose} disabled={submitting}>
                        Cancel
                    </Button>
                    <Button type="submit" icon="key" loading={submitting}>
                        Reset password
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
