// Domain types for the Silvern Capital engagement dashboard.
// Kept framework-agnostic so they can be reused by skills/agents and tests.

export type EngagementStatus = 'Active' | 'Onboarding' | 'At Risk' | 'Renewal' | 'Closed'
export type HealthScore = 'Healthy' | 'Watch' | 'Critical'
export type ProductLineId =
  | 'advisory-retainer'
  | 'ma-advisory'
  | 'capital-raising'
  | 'portfolio-analytics'
  | 'risk-compliance'

export interface ProductLine {
  id: ProductLineId
  name: string
  /** Short label for tight UI spaces. */
  short: string
  /** Recurring vs project-based revenue model. */
  model: 'Recurring' | 'Project'
}

export interface Engagement {
  id: string
  client: string
  segment: 'Enterprise' | 'Mid-Market' | 'Boutique'
  productLine: ProductLineId
  owner: string
  status: EngagementStatus
  health: HealthScore
  /** Annualized contract value in USD. */
  acv: number
  /** 0–100 — share of engaged scope delivered to date. */
  progress: number
  startDate: string // ISO
  renewalDate: string // ISO
  region: 'North America' | 'EMEA' | 'APAC'
}

export interface MonthlyRevenue {
  month: string // e.g. "Jan"
  recurring: number
  project: number
}

export interface ForecastPoint {
  month: string
  actual: number | null
  forecast: number
  /** Committed pipeline expected to close that month. */
  pipeline: number
}
