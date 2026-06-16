import type { ForecastPoint, MonthlyRevenue } from './types'

// Trailing 12 months of recognized revenue (USD, thousands rolled up to full $).
export const MONTHLY_REVENUE: MonthlyRevenue[] = [
  { month: 'Jul', recurring: 720_000, project: 310_000 },
  { month: 'Aug', recurring: 735_000, project: 280_000 },
  { month: 'Sep', recurring: 760_000, project: 420_000 },
  { month: 'Oct', recurring: 778_000, project: 510_000 },
  { month: 'Nov', recurring: 795_000, project: 640_000 },
  { month: 'Dec', recurring: 812_000, project: 880_000 },
  { month: 'Jan', recurring: 840_000, project: 390_000 },
  { month: 'Feb', recurring: 865_000, project: 470_000 },
  { month: 'Mar', recurring: 889_000, project: 720_000 },
  { month: 'Apr', recurring: 910_000, project: 560_000 },
  { month: 'May', recurring: 936_000, project: 640_000 },
  { month: 'Jun', recurring: 958_000, project: 705_000 },
]

// Forward-looking forecast. `actual` is null for future months.
export const FORECAST: ForecastPoint[] = [
  { month: 'Apr', actual: 1_470_000, forecast: 1_440_000, pipeline: 0 },
  { month: 'May', actual: 1_576_000, forecast: 1_520_000, pipeline: 0 },
  { month: 'Jun', actual: 1_663_000, forecast: 1_610_000, pipeline: 0 },
  { month: 'Jul', actual: null, forecast: 1_690_000, pipeline: 240_000 },
  { month: 'Aug', actual: null, forecast: 1_745_000, pipeline: 360_000 },
  { month: 'Sep', actual: null, forecast: 1_820_000, pipeline: 520_000 },
  { month: 'Oct', actual: null, forecast: 1_910_000, pipeline: 610_000 },
  { month: 'Nov', actual: null, forecast: 2_005_000, pipeline: 700_000 },
  { month: 'Dec', actual: null, forecast: 2_140_000, pipeline: 880_000 },
]

/** Net revenue retention for the trailing 12 months, as a ratio (1.18 = 118%). */
export const NET_REVENUE_RETENTION = 1.18
/** Quarter-to-date attainment against quota target (0–1). */
export const QUOTA_ATTAINMENT = 0.94
