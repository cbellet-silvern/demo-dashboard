---
name: weekly-revenue-review
description: >-
  Produce the weekly revenue review for the Silvern Capital revenue team — KPIs, trend,
  forecast, and the accounts that need attention this week. Use when the user says "weekly
  review", "prep the revenue sync", or "what's the state of the book". Optionally files
  follow-ups to Asana and GitHub.
---

# Weekly revenue review

Generates a concise, decision-ready review the revenue lead can drop into a Monday sync.

## Steps

1. **Pull the numbers.** Read `src/lib/metrics.ts`, `src/data/revenue.ts`, and
   `src/data/engagements.ts`. Compute (or have the `revenue-forecast-analyst` agent
   compute): Total ACV, NRR, revenue growth (trailing 12 mo), committed pipeline, quota
   attainment, and ACV at risk.

2. **Summarize the trend.** One paragraph: where revenue is heading, recurring vs. project
   mix, and the fastest-growing product line.

3. **Forecast call-out.** Compare the latest actual vs. forecast and state whether the team
   is tracking ahead or behind, with the committed pipeline through year-end.

4. **Accounts to watch.** Delegate to the `engagement-health-analyst` agent (or read the
   data directly) for the ranked top 3–5 at-risk / renewing accounts with $ exposure.

5. **Assemble the report** in this structure:
   - **Headline** — one line on overall health.
   - **KPIs** — a compact table.
   - **Trend & forecast** — 2–3 sentences.
   - **Accounts to watch** — ranked table with owner + recommended action.
   - **Suggested follow-ups** — bullet list.

6. **Offer to action it.** Ask whether to:
   - create Asana tasks for the flagged accounts (`renewal-sync`), and/or
   - open a GitHub issue for any product/data problem surfaced.
   Only write to Asana/GitHub after explicit confirmation.

## Output

Markdown, skimmable in under a minute. Lead with the headline. Keep tables tight and put
the dollar exposure front and center.
