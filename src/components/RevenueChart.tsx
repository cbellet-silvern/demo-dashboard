import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { monthlyTotals } from '../lib/metrics'
import { usd } from '../lib/format'
import { ChartTooltip, axisStyle, gridStyle } from './chartTheme'

export function RevenueChart() {
  const data = monthlyTotals()
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="gRecurring" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5b8cff" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#5b8cff" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="gProject" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#37d3a0" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#37d3a0" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="month" {...axisStyle} />
        <YAxis {...axisStyle} tickFormatter={(v) => usd(v as number)} width={56} />
        <Tooltip content={<ChartTooltip formatter={usd} />} />
        <Area
          type="monotone"
          dataKey="recurring"
          name="Recurring"
          stackId="1"
          stroke="#5b8cff"
          strokeWidth={2}
          fill="url(#gRecurring)"
        />
        <Area
          type="monotone"
          dataKey="project"
          name="Project"
          stackId="1"
          stroke="#37d3a0"
          strokeWidth={2}
          fill="url(#gProject)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
