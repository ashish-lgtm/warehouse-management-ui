import { useState, type ChangeEvent, type FormEvent } from 'react'
import Alert from './Alert'
import Button from './Button'
import Modal from './Modal'
import SelectField from './SelectField'
import TextField from './TextField'
import { createUser } from '../api/usersApi'
import { ApiError, getErrorMessage } from '../api/ApiError'
import { ALL_ROLES, ROLE_LABELS } from '../utils/permissions'
import type { Role, User } from '../types/auth'

interface CreateUserDialogProps {
    open: boolean
    onClose: () => void
    onCreated: (user: User) => void
}

interface FormValues {
    username: string
    password: string
    role: Role
    first_name: string
    last_name: string
    email: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const EMPTY_FORM: FormValues = {
    username: '',
    password: '',
    role: 'technician',
    first_name: '',
    last_name: '',
    email: '',
}

const MIN_PASSWORD_LENGTH = 8

/**
 * Modal form for creating a user account with a role and initial password.
 * Shows client-side validation and backend field errors inline.
 */
export default function CreateUserDialog({ open, onClose, onCreated }: CreateUserDialogProps) {
    const [values, setValues] = useState<FormValues>(EMPTY_FORM)
    const [errors, setErrors] = useState<FormErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    /**
     * Updates a field and clears its error.
     */
    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = event.target
        setValues((current) => ({ ...current, [name]: value }))
        setErrors((current) => ({ ...current, [name]: undefined }))
    }

    /**
     * Resets the form and closes the dialog.
     */
    function handleClose() {
        setValues(EMPTY_FORM)
        setErrors({})
        setFormError(null)
        onClose()
    }

    /**
     * Returns client-side validation errors for the current values.
     */
    function validate(): FormErrors {
        const next: FormErrors = {}
        if (!values.username.trim()) {
            next.username = 'Username is required.'
        }
        if (values.password.length < MIN_PASSWORD_LENGTH) {
            next.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
        }
        if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) {
            next.email = 'Enter a valid email address.'
        }
        return next
    }

    /**
     * Validates and submits the new user, then notifies the parent.
     */
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)
        const validation = validate()
        if (Object.keys(validation).length > 0) {
            setErrors(validation)
            return
        }
        setSubmitting(true)
        try {
            const created = await createUser({ ...values, username: values.username.trim() })
            setValues(EMPTY_FORM)
            onCreated(created)
        } catch (error) {
            if (error instanceof ApiError) {
                const fieldErrors: FormErrors = {}
                for (const key of Object.keys(EMPTY_FORM) as (keyof FormValues)[]) {
                    if (error.fieldErrors[key]?.length) {
                        fieldErrors[key] = error.fieldErrors[key].join(' ')
                    }
                }
                setErrors(fieldErrors)
            }
            setFormError(getErrorMessage(error))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Modal open={open} title="Create user" description="New users can sign in immediately." onClose={handleClose} size="lg">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4" aria-label="Create user">
                {formError ? (
                    <Alert tone="error" title="Could not create user">
                        {formError}
                    </Alert>
                ) : null}
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Username" name="username" value={values.username} onChange={handleChange} error={errors.username} autoComplete="off" required />
                    <SelectField
                        label="Role"
                        name="role"
                        value={values.role}
                        onChange={handleChange}
                        options={ALL_ROLES.map((role) => ({ value: role, label: ROLE_LABELS[role] }))}
                        error={errors.role}
                        required
                    />
                    <TextField label="First name" name="first_name" value={values.first_name} onChange={handleChange} error={errors.first_name} />
                    <TextField label="Last name" name="last_name" value={values.last_name} onChange={handleChange} error={errors.last_name} />
                    <TextField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} className="sm:col-span-2" />
                    <TextField
                        label="Initial password"
                        name="password"
                        type="password"
                        value={values.password}
                        onChange={handleChange}
                        error={errors.password}
                        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
                        autoComplete="new-password"
                        className="sm:col-span-2"
                        required
                    />
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                    <Button variant="secondary" onClick={handleClose} disabled={submitting}>
                        Cancel
                    </Button>
                    <Button type="submit" icon="plus" loading={submitting}>
                        Create user
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
