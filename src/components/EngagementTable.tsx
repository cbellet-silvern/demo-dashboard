import { useMemo, useState } from 'react'
import { ENGAGEMENTS } from '../data/engagements'
import { productLine } from '../data/productLines'
import { usd } from '../lib/format'
import { HealthBadge, StatusBadge } from './Badges'
import type { Engagement } from '../data/types'

type SortKey = 'client' | 'acv' | 'progress'
const FILTERS = ['All', 'Active', 'At Risk', 'Renewal', 'Onboarding'] as const

export function EngagementTable() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [sortKey, setSortKey] = useState<SortKey>('acv')

  const rows = useMemo(() => {
    const filtered =
      filter === 'All' ? ENGAGEMENTS : ENGAGEMENTS.filter((e) => e.status === filter)
    return filtered.slice().sort((a, b) => {
      if (sortKey === 'client') return a.client.localeCompare(b.client)
      return (b[sortKey] as number) - (a[sortKey] as number)
    })
  }, [filter, sortKey])

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filter === f
                ? 'bg-accent text-white'
                : 'bg-panel2 text-muted hover:text-silver'
            }`}
          >
            {f}
          </button>
        ))}
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value as SortKey)}
          className="ml-auto rounded-lg border border-edge bg-panel2 px-2.5 py-1 text-xs text-silver outline-none focus:border-accent"
        >
          <option value="acv">Sort: ACV</option>
          <option value="progress">Sort: Progress</option>
          <option value="client">Sort: Client</option>
        </select>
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
