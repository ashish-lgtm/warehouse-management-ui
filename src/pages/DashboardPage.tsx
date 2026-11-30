import { useMemo } from 'react'
import Alert from '../components/Alert'
import Card from '../components/Card'
import LiveIndicator from '../components/LiveIndicator'
import OccupancyBar from '../components/OccupancyBar'
import OccupancyHistoryChart from '../components/OccupancyHistoryChart'
import PageHeader from '../components/PageHeader'
import PalletTable from '../components/PalletTable'
import Spinner from '../components/Spinner'
import StatCard from '../components/StatCard'
import { DASHBOARD_POLL_INTERVAL_MS, useDashboardData } from '../hooks/useDashboardData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { percent } from '../utils/formatters'
import { getOccupiedLocations } from '../utils/locations'

/**
 * Auditor dashboard: occupancy KPIs, a 7-day history chart and the list
 * of pallets currently in storage. Refreshes every 30 seconds.
 */
export default function DashboardPage() {
    useDocumentTitle('Dashboard')
    const { data, loading, refreshing, error, lastUpdated, reload } = useDashboardData()
    const occupiedLocations = useMemo(() => getOccupiedLocations(data?.locations ?? []), [data])

    return (
        <>
            <PageHeader
                title="Dashboard"
                subtitle="Occupancy overview and audit trail of stored pallets."
                actions={
                    <LiveIndicator
                        lastUpdated={lastUpdated}
                        refreshing={refreshing}
                        hasError={Boolean(error)}
                        intervalSeconds={DASHBOARD_POLL_INTERVAL_MS / 1000}
                        onRefresh={() => void reload()}
                    />
                }
            />

            {error ? (
                <Alert tone="error" title="Could not load dashboard data" className="mb-4">
                    {error}
                </Alert>
            ) : null}

            {loading && !data ? (
                <div className="flex justify-center py-16">
                    <Spinner className="h-8 w-8 text-primary" label="Loading dashboard" />
                </div>
            ) : null}

            {data ? (
                <div className="flex flex-col gap-6">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            label="Occupied"
                            value={data.stats.occupied}
                            detail={`${percent(data.stats.occupied, data.stats.total_storage)}% of storage`}
                            icon="box"
                            tone="occupied"
                        />
                        <StatCard
                            label="Free"
                            value={data.stats.free}
                            detail={`${percent(data.stats.free, data.stats.total_storage)}% of storage`}
                            icon="check"
                            tone="free"
                        />
                        <StatCard label="Total storage" value={data.stats.total_storage} detail="Excludes transfer point A1" icon="map" />
                        <StatCard
                            label="Active pallets"
                            value={data.stats.active_pallets.length}
                            detail="Currently in the rack"
                            icon="load"
                            tone="primary"
                        />
                    </div>

                    <Card title="Utilisation">
                        <OccupancyBar occupied={data.stats.occupied} free={data.stats.free} />
                    </Card>

                    <Card title="7-day occupancy history" subtitle="Occupied vs free storage slots per day">
                        <OccupancyHistoryChart history={data.history} />
                    </Card>

                    <Card
                        title="Pallets in storage"
                        subtitle={`${occupiedLocations.length} pallet${occupiedLocations.length === 1 ? '' : 's'}`}
                        bodyClassName=""
                    >
                        <PalletTable locations={occupiedLocations} />
                    </Card>
                </div>
            ) : null}
        </>
    )
}
