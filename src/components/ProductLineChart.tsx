import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { acvByProductLine } from '../lib/metrics'
import { PRODUCT_LINE_COLORS } from '../data/productLines'
import { usd } from '../lib/format'
import { ChartTooltip } from './chartTheme'

export function ProductLineChart() {
  const data = acvByProductLine()
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="flex items-center gap-4">
      <ResponsiveContainer width="55%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={92}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((d) => (
              <Cell key={d.id} fill={PRODUCT_LINE_COLORS[d.id]} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip formatter={usd} />} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="flex-1 space-y-2.5">
        {data
          .slice()
          .sort((a, b) => b.value - a.value)
          .map((d) => (
            <li key={d.id} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-silver">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: PRODUCT_LINE_COLORS[d.id] }}
                />
                {d.name}
              </span>
              <span className="tabular-nums text-muted">
                {usd(d.value)} · {Math.round((d.value / total) * 100)}%
              </span>
            </li>
          ))}
      </ul>
    </div>
  )
}
