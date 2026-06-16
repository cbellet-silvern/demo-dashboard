import type { TooltipProps } from 'recharts'

// Shared Recharts styling so every chart matches the dark Silvern theme.
export const axisStyle = {
  stroke: '#8a97b1',
  tick: { fill: '#8a97b1', fontSize: 12 },
  tickLine: false,
  axisLine: { stroke: '#22304f' },
} as const

export const gridStyle = {
  stroke: '#22304f',
  strokeDasharray: '3 3',
  vertical: false,
} as const

interface ChartTooltipProps extends TooltipProps<number, string> {
  formatter?: (v: number) => string
}

export function ChartTooltip({ active, payload, label, formatter }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null
  return (
    <div className="rounded-xl border border-edge bg-panel2/95 px-3 py-2 text-xs shadow-xl backdrop-blur">
      <div className="mb-1 font-semibold text-white">{label}</div>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
            {entry.name}
          </span>
          <span className="font-medium text-silver">
            {formatter ? formatter(entry.value as number) : entry.value}
          </span>
        </div>
      ))}
    </div>
  )
}
