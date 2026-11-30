import Icon, { type IconName } from './Icon'

export type StatTone = 'neutral' | 'free' | 'occupied' | 'primary'

interface StatCardProps {
    label: string
    value: number | string
    detail?: string
    icon: IconName
    tone?: StatTone
}

const TONE_CLASSES: Record<StatTone, string> = {
    neutral: 'bg-surface-muted text-ink-muted',
    free: 'bg-free-soft text-free',
    occupied: 'bg-occupied-soft text-occupied',
    primary: 'bg-primary-soft text-primary',
}

/**
 * KPI tile showing a labelled metric with an icon and optional detail line.
 */
export default function StatCard({ label, value, detail, icon, tone = 'neutral' }: StatCardProps) {
    return (
        <div className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5 shadow-sm">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${TONE_CLASSES[tone]}`}>
                <Icon name={icon} className="h-6 w-6" />
            </span>
            <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">{label}</p>
                <p className="mt-1 font-mono text-3xl font-bold text-ink tabular-nums">{value}</p>
                {detail ? <p className="mt-0.5 text-xs text-ink-muted">{detail}</p> : null}
            </div>
        </div>
    )
}
