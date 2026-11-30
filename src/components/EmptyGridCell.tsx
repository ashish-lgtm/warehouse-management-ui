interface EmptyGridCellProps {
    code: string
}

/**
 * Placeholder for a grid position the API did not return (e.g. while loading).
 */
export default function EmptyGridCell({ code }: EmptyGridCellProps) {
    return (
        <div
            className="flex aspect-square min-h-14 w-full items-start rounded-md border-2 border-dashed border-border bg-surface-muted p-1 sm:p-2.5"
            aria-label={`Location ${code}, unavailable`}
        >
            <span className="font-mono text-sm font-bold text-ink-subtle sm:text-lg">{code}</span>
        </div>
    )
}
