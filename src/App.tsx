import { Header } from './components/Header'
import { KpiCard } from './components/KpiCard'
import { Panel } from './components/Panel'
import { RevenueChart } from './components/RevenueChart'
import { ProductLineChart } from './components/ProductLineChart'
import { ForecastChart } from './components/ForecastChart'
import { EngagementTable } from './components/EngagementTable'
import {
  activeCount,
  atRiskACV,
  committedPipeline,
  renewalsDueACV,
  revenueGrowth,
  totalACV,
} from './lib/metrics'
import { NET_REVENUE_RETENTION, QUOTA_ATTAINMENT } from './data/revenue'
import { usd, pct } from './lib/format'

export default function App() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-6">
      <Header />

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="Total ACV"
          value={usd(totalACV())}
          delta={revenueGrowth()}
          sub="vs. 12 mo ago"
        />
        <KpiCard
          label="Net Revenue Retention"
          value={pct(NET_REVENUE_RETENTION)}
          delta={0.04}
          sub="trailing 12 mo"
        />
        <KpiCard
          label="Active Engagements"
          value={String(activeCount())}
          sub={`${usd(renewalsDueACV())} up for renewal`}
        />
        <KpiCard
          label="ACV At Risk"
          value={usd(atRiskACV())}
          delta={0.09}
          invertDelta
          sub="critical / at-risk"
        />
      </div>

      {/* Charts row */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel
          title="Revenue trend"
          subtitle="Recurring vs. project, trailing 12 months"
          className="lg:col-span-2"
        >
          <RevenueChart />
        </Panel>
        <Panel title="Revenue mix" subtitle="ACV by product line">
          <ProductLineChart />
        </Panel>
      </div>

      {/* Forecast row */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel
          title="Forecast vs. actual"
          subtitle={`${usd(committedPipeline())} committed pipeline through year-end`}
          className="lg:col-span-2"
          action={
            <span className="rounded-lg bg-panel2 px-2.5 py-1 text-xs text-muted">
              Attainment {pct(QUOTA_ATTAINMENT)}
            </span>
          }
        >
          <ForecastChart />
        </Panel>
        <Panel title="Health signals" subtitle="Where to focus this week">
          <HealthSignals />
        </Panel>
      </div>

      {/* Engagement table */}
      <div className="mt-4">
        <Panel title="Engagements" subtitle="Active book of business">
          <EngagementTable />
        </Panel>
      </div>

      <footer className="mt-8 pb-4 text-center text-xs text-muted">
        Demo data · Silvern Capital engagement dashboard · built with Claude Code
      </footer>
    </div>
  )
}

function HealthSignals() {
  const signals = [
    {
      tone: 'danger' as const,
      title: 'Kestrel Energy Partners',
      body: 'Critical health, renewal in 33 days. $1.12M ACV exposed.',
    },
    {
      tone: 'danger' as const,
      title: 'Volta Mobility Group',
      body: 'Usage down 40% QoQ. Flagged at-risk by analytics agent.',
    },
    {
      tone: 'warn' as const,
      title: 'Meridian Biopharma',
      body: 'Renewal closes June 30 — proposal pending sign-off.',
    },
    {
      tone: 'accent' as const,
      title: 'Orion Infrastructure Fund',
      body: 'New $3.1M M&A engagement onboarding — kickoff this week.',
    },
  ]
  const dot: Record<string, string> = {
    danger: 'bg-danger',
    warn: 'bg-warn',
    accent: 'bg-accent',
  }
  return (
    <ul className="space-y-3.5">
      {signals.map((s) => (
        <li key={s.title} className="flex gap-3">
          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot[s.tone]}`} />
          <div>
            <div className="text-sm font-medium text-white">{s.title}</div>
            <div className="text-xs text-muted">{s.body}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
