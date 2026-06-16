# Silvern Capital — Engagement Dashboard

Internal dashboard for tracking customer **engagements**, **revenue**, **product lines**,
and **forecast**. This file is Claude Code's project memory — it's loaded into context
automatically at the start of every session. Keep it accurate and concise.

## What this app is

A single-page React dashboard for the Silvern Capital revenue team. It surfaces the
active book of business, revenue trend (recurring vs. project), revenue mix by product
line, forecast vs. actual with committed pipeline, and per-engagement health.

All data is **mock/seed data** today (`src/data/`). There is no backend yet — the GitHub
and Asana MCP integrations are the live, external surfaces (see below).

## Tech stack

- **Vite + React 18 + TypeScript** (strict mode)
- **Tailwind CSS** for styling — dark "Silvern" theme defined in `tailwind.config.js`
- **Recharts** for all charts
- No state library; component-local `useState`/`useMemo` is sufficient at this size.

## Commands

| Task            | Command         |
| --------------- | --------------- |
| Dev server      | `npm run dev`   |
| Production build| `npm run build` |
| Type-check only | `npm run lint`  |

Always run `npm run build` before committing — it runs `tsc -b` and will fail on type
errors. Strict TS is on, including `noUnusedLocals`/`noUnusedParameters`.

## Architecture & conventions

```
src/
  data/         # types + seed data — the single source of truth for the demo
  lib/          # pure functions: metrics (selectors) and formatting helpers
  components/   # presentational React components (one component per file)
  App.tsx       # layout & composition only — no business logic here
```

- **Keep business logic in `src/lib/metrics.ts`**, not in components. Components read
  derived values; they don't compute rollups inline. New KPI? Add a selector first.
- **Money is always formatted through `src/lib/format.ts`** (`usd`, `usdFull`, `pct`).
  Never hand-format currency in a component.
- **Types live in `src/data/types.ts`** and are imported with `import type`.
- **Colors come from the Tailwind theme or `PRODUCT_LINE_COLORS`** — no raw hex in JSX
  except inside chart components, which need literal colors for Recharts/SVG fills.
- Chart styling is centralized in `src/components/chartTheme.tsx` — reuse `axisStyle`,
  `gridStyle`, and `<ChartTooltip>` so every chart stays visually consistent.

## Domain glossary

- **ACV** — annualized contract value of an engagement (USD).
- **Engagement** — a contracted client relationship; has a status, health, owner, and
  product line. See `Engagement` in `src/data/types.ts`.
- **Product line** — Advisory Retainer, M&A Advisory, Capital Raising, Portfolio
  Analytics, Risk & Compliance. Each is `Recurring` or `Project`.
- **NRR** — net revenue retention (expansion + churn) over trailing 12 months.
- **Committed pipeline** — forecasted deals expected to close in a given month.
- **Health** — `Healthy` / `Watch` / `Critical`, a leading indicator independent of status.

## Working agreements for Claude

- This is a **customer-facing demo**. Favor clarity and visual polish over cleverness.
- When adding data, keep it internally consistent: per-engagement ACV should roll up
  sensibly into the revenue and forecast series.
- Prefer small, composable components. If a component exceeds ~120 lines, split it.
- Don't introduce new dependencies without a clear reason — the demo should stay lean.

## External integrations (MCP)

This repo is configured for two MCP servers (see `.mcp.json`):

- **GitHub** — issues, PRs, and code review. Claude is installed on the repo, so you can
  open issues/PRs and respond to reviews directly.
- **Asana** — project management for the revenue team. Use it to turn at-risk
  engagements and renewals into tracked tasks.

See `.claude/skills/` for repeatable workflows that combine the dashboard data with these
integrations (e.g. opening Asana renewal tasks, filing GitHub issues from health signals).
