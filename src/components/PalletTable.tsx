import EmptyState from './EmptyState'
import { formatDateTime } from '../utils/formatters'
import type { Location } from '../types/warehouse'

interface PalletTableProps {
    locations: Location[]
}

/**
 * Table of pallets currently in storage, one row per occupied location.
 * Scrolls horizontally on narrow screens.
 */
export default function PalletTable({ locations }: PalletTableProps) {
    const rows = locations.filter((location) => location.pallet !== null)

    if (rows.length === 0) {
        return (
            <EmptyState icon="box" title="No pallets in storage">
                All storage locations are currently free.
            </EmptyState>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-border bg-surface-muted text-xs tracking-wide text-ink-muted uppercase">
                    <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Location</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Pallet</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Barcode</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Product</th>
                        <th scope="col" className="px-5 py-3 text-right font-semibold">Qty</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Loaded</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {rows.map((location) => (
                        <tr key={location.code} className="transition-colors duration-150 hover:bg-surface-muted">
                            <td className="px-5 py-3 font-mono font-bold text-ink">{location.code}</td>
                            <td className="px-5 py-3 font-mono text-ink">{location.pallet?.pallet_number}</td>
                            <td className="px-5 py-3 font-mono text-ink-muted">{location.pallet?.barcode}</td>
                            <td className="px-5 py-3 text-ink">{location.pallet?.product_name}</td>
                            <td className="px-5 py-3 text-right font-mono text-ink tabular-nums">{location.pallet?.quantity}</td>
                            <td className="px-5 py-3 whitespace-nowrap text-ink-muted">{formatDateTime(location.pallet?.loaded_at)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
