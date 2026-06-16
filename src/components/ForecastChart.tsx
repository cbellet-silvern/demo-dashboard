import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { FORECAST } from '../data/revenue'
import { usd } from '../lib/format'
import { ChartTooltip, axisStyle, gridStyle } from './chartTheme'

export function ForecastChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={FORECAST} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="month" {...axisStyle} />
        <YAxis {...axisStyle} tickFormatter={(v) => usd(v as number)} width={56} />
        <Tooltip content={<ChartTooltip formatter={usd} />} cursor={{ fill: 'rgba(91,140,255,0.06)' }} />
        <Bar dataKey="pipeline" name="Committed pipeline" fill="#f4b740" radius={[4, 4, 0, 0]} barSize={18} />
        <Line
          type="monotone"
          dataKey="forecast"
          name="Forecast"
          stroke="#5b8cff"
          strokeWidth={2}
          strokeDasharray="5 4"
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="actual"
          name="Actual"
          stroke="#37d3a0"
          strokeWidth={2.5}
          dot={{ r: 3, fill: '#37d3a0' }}
          connectNulls={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
