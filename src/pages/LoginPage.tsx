import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Alert from '../components/Alert'
import BrandMark from '../components/BrandMark'
import Button from '../components/Button'
import FullPageLoader from '../components/FullPageLoader'
import TextField from '../components/TextField'
import ThemeToggle from '../components/ThemeToggle'
import { getErrorMessage } from '../api/ApiError'
import { useAuth } from '../hooks/useAuth'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useNotify } from '../hooks/useNotify'
import { homePathForRole } from '../utils/permissions'
import { NAV_ITEMS } from '../utils/navigation'
import type { Role } from '../types/auth'

interface LocationState {
    from?: string
}

/**
 * Chooses where to go after login: the originally requested page if the
 * role may access it, otherwise the role's home page.
 */
function resolveRedirect(role: Role, from: string | undefined): string {
    if (from) {
        const target = NAV_ITEMS.find((item) => from.startsWith(item.path))
        if (target && target.roles.includes(role)) {
            return from
        }
    }
    return homePathForRole(role)
}

/**
 * Sign-in screen. Split layout on desktop (brand panel + form), single
 * column on mobile. Performs a role-aware redirect after success.
 */
export default function LoginPage() {
    useDocumentTitle('Sign in')
    const { user, status, login } = useAuth()
    const { notify } = useNotify()
    const navigate = useNavigate()
    const location = useLocation()
    const from = (location.state as LocationState | null)?.from

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    if (status === 'checking') {
        return <FullPageLoader label="Restoring session…" />
    }
    if (user) {
        return <Navigate to={resolveRedirect(user.role, from)} replace />
    }

    /**
     * Submits credentials and redirects according to the user's role.
     */
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)
        if (!username.trim() || !password) {
            setError('Enter your username and password.')
            return
        }
        setSubmitting(true)
        try {
            const signedIn = await login({ username: username.trim(), password })
            notify('success', `Welcome, ${signedIn.first_name || signedIn.username}`)
            navigate(resolveRedirect(signedIn.role, from), { replace: true })
        } catch (caught) {
            setError(getErrorMessage(caught))
            setSubmitting(false)
        }
    }

    return (
        <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
            <aside className="relative hidden overflow-hidden bg-chrome p-12 lg:flex lg:flex-col lg:justify-between">
                <BrandMark />
                <div className="relative z-10 max-w-md">
                    <p className="text-xs font-semibold tracking-widest text-accent uppercase">Automated storage control</p>
                    <h2 className="mt-3 text-4xl leading-tight font-bold text-chrome-ink-strong">
                        Every pallet, every slot, in real time.
                    </h2>
                    <p className="mt-4 text-chrome-ink">
                        Monitor the 5×5 rack, dispatch the shuttle and audit occupancy from a single console.
                    </p>
                </div>
                <div className="grid w-56 grid-cols-5 gap-1.5 opacity-80" aria-hidden="true">
                    {Array.from({ length: 25 }, (_, index) => (
                        <span
                            key={index}
                            className={`aspect-square rounded-sm border ${
                                index === 0
                                    ? 'pattern-transfer border-accent bg-accent/20'
                                    : [3, 7, 8, 12, 16, 19, 22].includes(index)
                                      ? 'border-occupied/60 bg-occupied/40'
                                      : 'border-free/50 bg-free/25'
                            }`}
                        />
                    ))}
                </div>
            </aside>

            <main className="relative flex items-center justify-center px-4 py-10 sm:px-8">
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                    <ThemeToggle />
                </div>
                <div className="w-full max-w-sm">
                    <div className="mb-8 lg:hidden">
                        <BrandMark tone="dark" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-ink">Sign in</h1>
                    <p className="mt-1 text-sm text-ink-muted">Use your WMS operator account.</p>

                    <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4" aria-label="Sign in">
                        {error ? (
                            <Alert tone="error" title="Sign-in failed" onDismiss={() => setError(null)}>
                                {error}
                            </Alert>
                        ) : null}
                        <TextField
                            label="Username"
                            name="username"
                            autoComplete="username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            autoFocus
                            required
                        />
                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                        <Button type="submit" loading={submitting} className="mt-2 w-full">
                            Sign in
                        </Button>
                    </form>
                </div>
            </main>
        </div>
    )
}
