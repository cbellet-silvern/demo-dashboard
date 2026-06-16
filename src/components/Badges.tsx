import type { EngagementStatus, HealthScore } from '../data/types'

const STATUS_STYLE: Record<EngagementStatus, string> = {
  Active: 'bg-accent/15 text-accent',
  Onboarding: 'bg-accent2/15 text-accent2',
  'At Risk': 'bg-danger/15 text-danger',
  Renewal: 'bg-warn/15 text-warn',
  Closed: 'bg-muted/15 text-muted',
}

const HEALTH_STYLE: Record<HealthScore, string> = {
  Healthy: 'bg-accent2/15 text-accent2',
  Watch: 'bg-warn/15 text-warn',
  Critical: 'bg-danger/15 text-danger',
}

const HEALTH_DOT: Record<HealthScore, string> = {
  Healthy: 'bg-accent2',
  Watch: 'bg-warn',
  Critical: 'bg-danger',
}

export function StatusBadge({ status }: { status: EngagementStatus }) {
  return <span className={`pill ${STATUS_STYLE[status]}`}>{status}</span>
}

export function HealthBadge({ health }: { health: HealthScore }) {
  return (
    <span className={`pill ${HEALTH_STYLE[health]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${HEALTH_DOT[health]}`} />
      {health}
    </span>
  )
}
