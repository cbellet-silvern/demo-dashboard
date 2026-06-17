import { useMemo, useState } from 'react'
import { ENGAGEMENTS } from '../data/engagements'
import { productLine } from '../data/productLines'
import { usd, shortDate } from '../lib/format'
import { sortEngagements, type EngagementSortKey } from '../lib/metrics'
import { HealthBadge, StatusBadge } from './Badges'
import type { Engagement } from '../data/types'

const STATUS_FILTERS = ['All', 'Active', 'At Risk', 'Renewal', 'Onboarding'] as const
const HEALTH_FILTERS = ['All', 'Healthy', 'Watch', 'Critical'] as const

export function EngagementTable() {
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]>('All')
  const [healthFilter, setHealthFilter] = useState<(typeof HEALTH_FILTERS)[number]>('All')
  const [sortKey, setSortKey] = useState<EngagementSortKey>('acv')

  const rows = useMemo(() => {
    const filtered = ENGAGEMENTS.filter(
      (e) =>
        (statusFilter === 'All' || e.status === statusFilter) &&
        (healthFilter === 'All' || e.health === healthFilter),
    )
    return sortEngagements(filtered, sortKey)
  }, [statusFilter, healthFilter, sortKey])

  return (
    <div>
      <div className="mb-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                statusFilter === f
                  ? 'bg-accent text-white'
                  : 'bg-panel2 text-muted hover:text-silver'
              }`}
            >
              {f}
            </button>
          ))}
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as EngagementSortKey)}
            className="ml-auto rounded-lg border border-edge bg-panel2 px-2.5 py-1 text-xs text-silver outline-none focus:border-accent"
          >
            <option value="acv">Sort: ACV</option>
            <option value="renewalDate">Sort: Renewal</option>
            <option value="health">Sort: Health</option>
            <option value="progress">Sort: Progress</option>
            <option value="client">Sort: Client</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs uppercase tracking-wider text-muted">Health</span>
          {HEALTH_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setHealthFilter(f)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                healthFilter === f
                  ? 'bg-accent text-white'
                  : 'bg-panel2 text-muted hover:text-silver'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-edge text-xs uppercase tracking-wider text-muted">
              <th className="pb-2 pr-3 font-medium">Client</th>
              <th className="pb-2 pr-3 font-medium">Product line</th>
              <th className="pb-2 pr-3 font-medium">Owner</th>
              <th className="pb-2 pr-3 font-medium">Status</th>
              <th className="pb-2 pr-3 font-medium">Health</th>
              <th className="pb-2 pr-3 font-medium">Renewal</th>
              <th className="pb-2 pr-3 text-right font-medium">ACV</th>
              <th className="pb-2 font-medium">Progress</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <Row key={e.id} e={e} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Row({ e }: { e: Engagement }) {
  return (
    <tr className="border-b border-edge/50 transition hover:bg-panel2/40">
      <td className="py-3 pr-3">
        <div className="font-medium text-white">{e.client}</div>
        <div className="text-xs text-muted">
          {e.id} · {e.segment} · {e.region}
        </div>
      </td>
      <td className="py-3 pr-3 text-silver">{productLine(e.productLine).name}</td>
      <td className="py-3 pr-3 text-silver">{e.owner}</td>
      <td className="py-3 pr-3">
        <StatusBadge status={e.status} />
      </td>
      <td className="py-3 pr-3">
        <HealthBadge health={e.health} />
      </td>
      <td className="py-3 pr-3 text-silver tabular-nums">{shortDate(e.renewalDate)}</td>
      <td className="py-3 pr-3 text-right tabular-nums font-medium text-white">{usd(e.acv)}</td>
      <td className="py-3">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-panel2">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${e.progress}%` }}
            />
          </div>
          <span className="w-9 text-right text-xs tabular-nums text-muted">{e.progress}%</span>
        </div>
      </td>
    </tr>
  )
}
