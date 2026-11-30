import Icon from './Icon'

interface BrandMarkProps {
    tone?: 'light' | 'dark'
}

/**
 * Application logo and name. `light` is for dark backgrounds (sidebar),
 * `dark` for light backgrounds (login card).
 */
export default function BrandMark({ tone = 'light' }: BrandMarkProps) {
    return (
        <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-accent-ink">
                <Icon name="warehouse" className="h-5 w-5" />
            </span>
            <div className="leading-tight">
                <p className={`text-sm font-bold tracking-wide ${tone === 'light' ? 'text-chrome-ink-strong' : 'text-ink'}`}>
                    WMS Control
                </p>
                <p className={`text-[11px] tracking-wider uppercase ${tone === 'light' ? 'text-chrome-ink' : 'text-ink-muted'}`}>
                    Automated Storage
                </p>
            </div>
        </div>
    )
}
