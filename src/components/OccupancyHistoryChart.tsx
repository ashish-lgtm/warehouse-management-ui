import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import EmptyState from './EmptyState'
import { formatShortDay } from '../utils/formatters'
import type { OccupancyHistoryPoint } from '../types/dashboard'

interface OccupancyHistoryChartProps {
    history: OccupancyHistoryPoint[]
}

/**
 * Stacked bar chart of daily occupied vs free slots over the last 7 days.
 * Colours come from CSS variables; series are also named in the legend
 * and tooltip, and a visually hidden table provides the raw numbers.
 */
export default function OccupancyHistoryChart({ history }: OccupancyHistoryChartProps) {
    if (history.length === 0) {
        return (
            <EmptyState icon="dashboard" title="No history yet">
                Occupancy snapshots will appear here once recorded.
            </EmptyState>
        )
    }

    const data = history.map((point) => ({ ...point, label: formatShortDay(point.date) }))

    return (
        <figure>
            <div className="h-72 w-full" aria-hidden="true">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--wms-chart-grid)" vertical={false} />
                        <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'var(--wms-ink-muted)' }} tickLine={false} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--wms-ink-muted)' }} tickLine={false} />
                        <Tooltip
                            cursor={{ fill: 'var(--wms-surface-muted)' }}
                            contentStyle={{
                                borderRadius: 6,
                                borderColor: 'var(--wms-border)',
                                background: 'var(--wms-surface)',
                                color: 'var(--wms-ink)',
                                fontSize: 12,
                            }}
                        />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <Bar dataKey="occupied" name="Occupied" stackId="slots" fill="var(--wms-chart-occupied)" />
                        <Bar dataKey="free" name="Free" stackId="slots" fill="var(--wms-chart-free)" radius={[3, 3, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <figcaption className="sr-only">Occupied and free storage slots per day for the last 7 days.</figcaption>
            <table className="sr-only">
                <thead>
                    <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Occupied</th>
                        <th scope="col">Free</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((point) => (
                        <tr key={point.date}>
                            <td>{point.date}</td>
                            <td>{point.occupied}</td>
                            <td>{point.free}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </figure>
    )
}
