import { useMemo, useRef, useState } from 'react'
import Alert from '../components/Alert'
import Button from '../components/Button'
import Card from '../components/Card'
import ConfirmDialog from '../components/ConfirmDialog'
import GridLegend from '../components/GridLegend'
import LiveIndicator from '../components/LiveIndicator'
import LoadPalletDialog from '../components/LoadPalletDialog'
import LocationDetailsPanel from '../components/LocationDetailsPanel'
import OccupancyBar from '../components/OccupancyBar'
import PageHeader from '../components/PageHeader'
import Spinner from '../components/Spinner'
import WarehouseGrid from '../components/WarehouseGrid'
import { unloadPallet } from '../api/warehouseApi'
import { getErrorMessage } from '../api/ApiError'
import { useAuth } from '../hooks/useAuth'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useNotify } from '../hooks/useNotify'
import { useWarehousePolling, WAREHOUSE_POLL_INTERVAL_MS } from '../hooks/useWarehousePolling'
import { canOperate } from '../utils/permissions'
import type { Location } from '../types/warehouse'

const DESKTOP_BREAKPOINT_PX = 1024

/**
 * Warehouse map container page.
 * - Polls locations every 5 s and renders the 5×5 grid.
 * - Selecting a slot shows its details; operators can unload occupied
 *   slots (with confirmation) or load into free ones.
 */
export default function WarehousePage() {
    useDocumentTitle('Warehouse Map')
    const { user } = useAuth()
    const { notify } = useNotify()
    const { locations, loading, refreshing, error, lastUpdated, reload } = useWarehousePolling()
    const isOperator = canOperate(user?.role)

    const [selectedCode, setSelectedCode] = useState<string | null>(null)
    const [unloadTarget, setUnloadTarget] = useState<Location | null>(null)
    const [unloading, setUnloading] = useState(false)
    const [loadOpen, setLoadOpen] = useState(false)
    const [loadDestination, setLoadDestination] = useState<string | undefined>()
    const detailsRef = useRef<HTMLDivElement>(null)

    const selectedLocation = useMemo(
        () => locations.find((location) => location.code === selectedCode) ?? null,
        [locations, selectedCode],
    )
    const counts = useMemo(() => {
        const storage = locations.filter((location) => !location.is_transfer_point)
        const occupied = storage.filter((location) => location.is_occupied).length
        return { occupied, free: storage.length - occupied }
    }, [locations])

    /**
     * Selects a slot; on small screens scrolls the details panel into view.
     */
    function handleSelect(location: Location) {
        setSelectedCode(location.code)
        if (window.innerWidth < DESKTOP_BREAKPOINT_PX) {
            window.requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        }
    }

    /**
     * Opens the load dialog, optionally pre-selecting a destination.
     */
    function openLoadDialog(destination?: string) {
        setLoadDestination(destination)
        setLoadOpen(true)
    }

    /**
     * Closes the load dialog after success, selects the new slot and refreshes.
     */
    function handleLoaded(destination: string) {
        setLoadOpen(false)
        setSelectedCode(destination)
        void reload()
    }

    /**
     * Sends the unload request for the confirmed location and refreshes the map.
     */
    async function confirmUnload() {
        if (!unloadTarget) {
            return
        }
        setUnloading(true)
        try {
            await unloadPallet({ location: unloadTarget.code })
            notify(
                'success',
                'Pallet unloaded',
                `${unloadTarget.pallet?.pallet_number ?? 'Pallet'} removed from ${unloadTarget.code}.`,
            )
            setUnloadTarget(null)
            await reload()
        } catch (caught) {
            notify('error', 'Unload failed', getErrorMessage(caught))
        } finally {
            setUnloading(false)
        }
    }

    return (
        <>
            <PageHeader
                title="Warehouse Map"
                subtitle="5 × 5 storage rack · columns A–E, rows 1–5 · A1 is the transfer point"
                actions={
                    <>
                        <LiveIndicator
                            lastUpdated={lastUpdated}
                            refreshing={refreshing}
                            hasError={Boolean(error)}
                            intervalSeconds={WAREHOUSE_POLL_INTERVAL_MS / 1000}
                            onRefresh={() => void reload()}
                        />
                        {isOperator ? (
                            <Button icon="load" onClick={() => openLoadDialog()}>
                                Load pallet
                            </Button>
                        ) : null}
                    </>
                }
            />

            {error ? (
                <Alert tone="error" title="Could not refresh the warehouse" className="mb-4">
                    {error} {locations.length ? 'Showing the last known state.' : ''}
                </Alert>
            ) : null}

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
                <Card title="Rack layout" actions={loading ? <Spinner /> : null} bodyClassName="p-3 sm:p-5">
                    <div className="mb-5">
                        <OccupancyBar occupied={counts.occupied} free={counts.free} />
                    </div>
                    <WarehouseGrid locations={locations} selectedCode={selectedCode} onSelect={handleSelect} />
                    <div className="mt-5 border-t border-border pt-4">
                        <GridLegend />
                    </div>
                </Card>

                <div ref={detailsRef} className="scroll-mt-20">
                    <Card title="Location details" className="lg:sticky lg:top-8">
                        <LocationDetailsPanel
                            location={selectedLocation}
                            canOperate={isOperator}
                            onUnload={setUnloadTarget}
                            onLoadHere={(location) => openLoadDialog(location.code)}
                            onClose={() => setSelectedCode(null)}
                        />
                    </Card>
                </div>
            </div>

            {isOperator ? (
                <LoadPalletDialog
                    open={loadOpen}
                    locations={locations}
                    initialDestination={loadDestination}
                    onClose={() => setLoadOpen(false)}
                    onLoaded={handleLoaded}
                />
            ) : null}

            <ConfirmDialog
                open={unloadTarget !== null}
                title="Unload pallet?"
                confirmLabel="Unload"
                busy={unloading}
                onConfirm={() => void confirmUnload()}
                onCancel={() => setUnloadTarget(null)}
            >
                The shuttle will move pallet{' '}
                <strong className="font-mono text-ink">{unloadTarget?.pallet?.pallet_number}</strong> from{' '}
                <strong className="font-mono text-ink">{unloadTarget?.code}</strong> to the transfer point and the slot
                will become free.
            </ConfirmDialog>
        </>
    )
}
