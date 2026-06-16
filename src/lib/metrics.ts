import { ENGAGEMENTS } from '../data/engagements'
import { MONTHLY_REVENUE, FORECAST } from '../data/revenue'
import { PRODUCT_LINES } from '../data/productLines'
import type { Engagement, ProductLineId } from '../data/types'

/** Total annualized contract value across all non-closed engagements. */
export function totalACV(engagements: Engagement[] = ENGAGEMENTS): number {
  return engagements
    .filter((e) => e.status !== 'Closed')
    .reduce((sum, e) => sum + e.acv, 0)
}

export function activeCount(engagements: Engagement[] = ENGAGEMENTS): number {
  return engagements.filter((e) => e.status === 'Active' || e.status === 'Onboarding').length
}

export function atRiskACV(engagements: Engagement[] = ENGAGEMENTS): number {
  return engagements
    .filter((e) => e.health === 'Critical' || e.status === 'At Risk')
    .reduce((sum, e) => sum + e.acv, 0)
}

export function renewalsDueACV(engagements: Engagement[] = ENGAGEMENTS): number {
  return engagements
    .filter((e) => e.status === 'Renewal')
    .reduce((sum, e) => sum + e.acv, 0)
}

/** Revenue grouped by product line (uses ACV as the rollup basis). */
export function acvByProductLine(
  engagements: Engagement[] = ENGAGEMENTS,
): { id: ProductLineId; name: string; value: number }[] {
  return PRODUCT_LINES.map((pl) => ({
    id: pl.id,
    name: pl.short,
    value: engagements
      .filter((e) => e.productLine === pl.id && e.status !== 'Closed')
      .reduce((sum, e) => sum + e.acv, 0),
  })).filter((d) => d.value > 0)
}

/** Combined monthly revenue with a `total` convenience field. */
export function monthlyTotals() {
  return MONTHLY_REVENUE.map((m) => ({ ...m, total: m.recurring + m.project }))
}

/** Trailing revenue growth: last month vs. first month of the window. */
export function revenueGrowth(): number {
  const series = monthlyTotals()
  const first = series[0].total
  const last = series[series.length - 1].total
  return (last - first) / first
}

/** Sum of committed pipeline across the forecast horizon. */
export function committedPipeline(): number {
  return FORECAST.reduce((sum, p) => sum + p.pipeline, 0)
}

export function healthBreakdown(engagements: Engagement[] = ENGAGEMENTS) {
  return {
    Healthy: engagements.filter((e) => e.health === 'Healthy').length,
    Watch: engagements.filter((e) => e.health === 'Watch').length,
    Critical: engagements.filter((e) => e.health === 'Critical').length,
  }
}
