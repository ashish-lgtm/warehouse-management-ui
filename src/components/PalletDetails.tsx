import { formatDateTime } from '../utils/formatters'
import type { Pallet } from '../types/warehouse'

interface PalletDetailsProps {
    pallet: Pallet
}

/**
 * Definition list of a pallet's attributes (number, barcode, product, qty, loaded time).
 */
export default function PalletDetails({ pallet }: PalletDetailsProps) {
    const rows: { label: string; value: string; mono?: boolean }[] = [
        { label: 'Pallet number', value: pallet.pallet_number, mono: true },
        { label: 'Barcode', value: pallet.barcode, mono: true },
        { label: 'Product', value: pallet.product_name },
        { label: 'Quantity', value: String(pallet.quantity), mono: true },
        { label: 'Loaded at', value: formatDateTime(pallet.loaded_at) },
    ]

    return (
        <dl className="divide-y divide-border rounded-md border border-border">
            {rows.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 px-3 py-2.5">
                    <dt className="text-xs font-medium text-ink-muted uppercase">{row.label}</dt>
                    <dd className={`text-right text-sm font-semibold text-ink ${row.mono ? 'font-mono' : ''}`}>{row.value}</dd>
                </div>
            ))}
        </dl>
    )
}
