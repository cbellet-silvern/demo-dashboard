import type { ProductLine, ProductLineId } from './types'

export const PRODUCT_LINES: ProductLine[] = [
  { id: 'advisory-retainer', name: 'Advisory Retainer', short: 'Advisory', model: 'Recurring' },
  { id: 'ma-advisory', name: 'M&A Advisory', short: 'M&A', model: 'Project' },
  { id: 'capital-raising', name: 'Capital Raising', short: 'Cap Raise', model: 'Project' },
  { id: 'portfolio-analytics', name: 'Portfolio Analytics', short: 'Analytics', model: 'Recurring' },
  { id: 'risk-compliance', name: 'Risk & Compliance', short: 'Risk', model: 'Recurring' },
]

export const PRODUCT_LINE_COLORS: Record<ProductLineId, string> = {
  'advisory-retainer': '#5b8cff',
  'ma-advisory': '#37d3a0',
  'capital-raising': '#f4b740',
  'portfolio-analytics': '#a78bfa',
  'risk-compliance': '#f06363',
}

export function productLine(id: ProductLineId): ProductLine {
  return PRODUCT_LINES.find((p) => p.id === id)!
}
