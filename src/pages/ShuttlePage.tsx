import Alert from '../components/Alert'
import BatteryGauge from '../components/BatteryGauge'
import Card from '../components/Card'
import Icon from '../components/Icon'
import LiveIndicator from '../components/LiveIndicator'
import PageHeader from '../components/PageHeader'
import ShuttleStatusBadge from '../components/ShuttleStatusBadge'
import Spinner from '../components/Spinner'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { SHUTTLE_POLL_INTERVAL_MS, useShuttleStatus } from '../hooks/useShuttleStatus'

/**
 * Shuttle status page showing identifier, operating status and battery
 * level, refreshed every 5 seconds.
 */
export default function ShuttlePage() {
    useDocumentTitle('Shuttle')
    const { data: shuttle, loading, refreshing, error, lastUpdated, reload } = useShuttleStatus()

    return (
        <>
            <PageHeader
                title="Shuttle"
                subtitle="Rail shuttle that moves pallets between the transfer point and storage slots."
                actions={
                    <LiveIndicator
                        lastUpdated={lastUpdated}
                        refreshing={refreshing}
                        hasError={Boolean(error)}
                        intervalSeconds={SHUTTLE_POLL_INTERVAL_MS / 1000}
                        onRefresh={() => void reload()}
                    />
                }
            />

            {error ? (
                <Alert tone="error" title="Could not load shuttle status" className="mb-4">
                    {error}
                </Alert>
            ) : null}

            {loading && !shuttle ? (
                <div className="flex justify-center py-16">
                    <Spinner className="h-8 w-8 text-primary" label="Loading shuttle" />
                </div>
            ) : null}

            {shuttle ? (
                <div className="grid gap-6 md:grid-cols-2" data-testid="shuttle-status">
                    <Card title="Unit">
                        <div className="flex items-start gap-4">
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-chrome text-accent">
                                <Icon name="shuttle" className="h-8 w-8" />
                            </span>
                            <dl className="grid flex-1 gap-4">
                                <div>
                                    <dt className="text-xs font-semibold tracking-wide text-ink-muted uppercase">Identifier</dt>
                                    <dd className="mt-1 font-mono text-2xl font-bold text-ink">{shuttle.identifier}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs font-semibold tracking-wide text-ink-muted uppercase">Status</dt>
                                    <dd className="mt-1.5">
                                        <ShuttleStatusBadge status={shuttle.status} />
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </Card>
                    <Card title="Battery">
                        <BatteryGauge percentage={shuttle.battery_percentage} />
                    </Card>
                </div>
            ) : null}
        </>
    )
}
