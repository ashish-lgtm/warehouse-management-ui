import { useNavigate } from 'react-router-dom'
import Alert from '../components/Alert'
import Card from '../components/Card'
import LiveIndicator from '../components/LiveIndicator'
import LoadPalletForm from '../components/LoadPalletForm'
import PageHeader from '../components/PageHeader'
import Spinner from '../components/Spinner'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useWarehousePolling, WAREHOUSE_POLL_INTERVAL_MS } from '../hooks/useWarehousePolling'

/**
 * Dedicated page for operators to load a pallet. The destination list
 * stays current because locations are polled every 5 seconds.
 */
export default function LoadPage() {
    useDocumentTitle('Load Pallet')
    const navigate = useNavigate()
    const { locations, loading, refreshing, error, lastUpdated, reload } = useWarehousePolling()

    /**
     * After a successful load, refresh and show the warehouse map.
     */
    function handleLoaded() {
        void reload()
        navigate('/warehouse')
    }

    return (
        <>
            <PageHeader
                title="Load Pallet"
                subtitle="Register an inbound pallet at the transfer point and send it to a free slot."
                actions={
                    <LiveIndicator
                        lastUpdated={lastUpdated}
                        refreshing={refreshing}
                        hasError={Boolean(error)}
                        intervalSeconds={WAREHOUSE_POLL_INTERVAL_MS / 1000}
                        onRefresh={() => void reload()}
                    />
                }
            />
            {error ? (
                <Alert tone="error" title="Could not load locations" className="mb-4">
                    {error}
                </Alert>
            ) : null}
            <Card title="Pallet details" className="max-w-3xl">
                {loading ? (
                    <div className="flex justify-center py-10">
                        <Spinner className="h-6 w-6 text-primary" label="Loading locations" />
                    </div>
                ) : (
                    <LoadPalletForm locations={locations} onLoaded={handleLoaded} />
                )}
            </Card>
        </>
    )
}
