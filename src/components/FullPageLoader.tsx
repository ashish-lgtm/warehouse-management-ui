import Spinner from './Spinner'

interface FullPageLoaderProps {
    label?: string
}

/**
 * Full-viewport loading state used while the session is being restored.
 */
export default function FullPageLoader({ label = 'Loading…' }: FullPageLoaderProps) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg text-ink-muted">
            <Spinner className="h-8 w-8 text-primary" label={label} />
            <p className="text-sm">{label}</p>
        </div>
    )
}
