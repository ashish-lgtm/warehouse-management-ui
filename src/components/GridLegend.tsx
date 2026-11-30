/**
 * Key explaining the map's colours, patterns and labels.
 */
export default function GridLegend() {
    const items = [
        { label: 'Free', description: 'Available storage', swatch: 'bg-free-soft border-free-border' },
        { label: 'Occupied', description: 'Holds a pallet', swatch: 'bg-occupied-soft pattern-occupied border-occupied-border' },
        { label: 'Transfer', description: 'A1 in/out point', swatch: 'bg-transfer-soft pattern-transfer border-transfer-border border-dashed' },
    ]

    return (
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted" aria-label="Map legend">
            {items.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                    <span className={`h-4 w-4 rounded border-2 ${item.swatch}`} aria-hidden="true" />
                    <span>
                        <span className="font-semibold text-ink">{item.label}</span> — {item.description}
                    </span>
                </li>
            ))}
        </ul>
    )
}
