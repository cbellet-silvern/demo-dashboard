# Silvern Capital — Engagement Dashboard

A demo dashboard for tracking **customer engagements, revenue, product lines, and
forecast** — built to showcase how [Claude Code](https://claude.com/claude-code) works on a
real project: project memory (`CLAUDE.md`), **skills**, **subagents**, **hooks**, and
**MCP** integrations (GitHub + Asana).

![stack](https://img.shields.io/badge/Vite-React%2018-5b8cff) ![ts](https://img.shields.io/badge/TypeScript-strict-37d3a0)

## The app

A single-page React dashboard with:

- **KPI cards** — Total ACV, Net Revenue Retention, Active Engagements, ACV at risk
- **Revenue trend** — recurring vs. project, trailing 12 months
- **Revenue mix** — ACV by product line (donut)
- **Forecast vs. actual** — with committed pipeline through year-end
- **Health signals** — where to focus this week
- **Engagements table** — filterable, sortable book of business

All figures are illustrative seed data in `src/data/`; the dashboard recomputes every
rollup from that data via selectors in `src/lib/metrics.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## How the Claude Code pieces fit together

This repo is itself the demo. Each capability maps to a file you can open and show:

| Capability | Where | What it does |
| ---------- | ----- | ------------ |
| **CLAUDE.md** | `CLAUDE.md` | Project memory: stack, architecture, conventions, domain glossary — loaded into every session automatically. |
| **Skills** | `.claude/skills/*/SKILL.md` | Repeatable workflows: `new-engagement`, `renewal-sync`, `weekly-revenue-review`. |
| **Subagents** | `.claude/agents/*.md` | `engagement-health-analyst` (flags risk, can file Asana/GitHub) and `revenue-forecast-analyst` (read-only analysis). |
| **Hooks** | `.claude/settings.json` + `.claude/hooks/` | `typecheck.sh` (type-check after every edit), `guard-data.sh` (block destructive bash), `session-summary.sh` (session log). |
| **MCP** | `.mcp.json` | GitHub (issues/PRs/review) and Asana (project management). |

### Try these prompts in Claude Code

- *"We just signed Aurora Wealth, a $1.4M Mid-Market Advisory Retainer — add it."* → uses the **`new-engagement`** skill.
- *"Which accounts are at risk this week?"* → invokes the **`engagement-health-analyst`** agent.
- *"What's our trailing revenue growth and NRR?"* → invokes the **`revenue-forecast-analyst`** agent.
- *"Sync upcoming renewals to Asana."* → uses the **`renewal-sync`** skill + Asana MCP.
- *"Prep the weekly revenue review."* → uses the **`weekly-revenue-review`** skill, which can fan out to both agents and both MCP servers.

Edit any `.ts`/`.tsx` file via Claude and watch the **type-check hook** run automatically.

## MCP setup

`.mcp.json` configures two servers. The GitHub server reads `GITHUB_MCP_TOKEN` — copy
`.env.example` to `.env` and fill it in. Asana authenticates via OAuth on first use.

## Project layout

```
src/
  data/         types + seed data (engagements, revenue, product lines, forecast)
  lib/          pure functions — metrics (selectors) + currency/format helpers
  components/   presentational React components (charts, table, KPI cards, badges)
  App.tsx       layout & composition

.claude/
  settings.json hooks configuration
  agents/       custom subagents
  skills/       custom skills
  hooks/        hook scripts
CLAUDE.md       project memory
.mcp.json       MCP server configuration
```

> Demo project. Data is fictional and for illustration only.
