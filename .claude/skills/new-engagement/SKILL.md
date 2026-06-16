---
name: new-engagement
description: >-
  Add a new customer engagement to the dashboard's seed data correctly and consistently.
  Use when the user says "add an engagement", "we just signed <client>", or wants a new
  account to appear in the table, KPIs, and revenue mix. Handles the data edit, keeps
  totals consistent, and verifies the build.
---

# Add a new engagement

Use this skill to add a record to `src/data/engagements.ts` so it flows correctly into the
KPI cards, revenue-mix donut, and engagements table.

## Steps

1. **Collect the required fields.** Ask the user for anything missing. Every engagement
   needs: client name, segment (`Enterprise` / `Mid-Market` / `Boutique`), product line,
   owner, status, health, ACV (USD), progress (0–100), start date, renewal date, region.
   - Valid product line IDs and statuses are defined in `src/data/types.ts`. Read it first.
   - If the owner is new, that's fine — `OWNERS` is derived automatically.

2. **Pick the next ID.** IDs follow `ENG-####`. Use the highest existing ID + a small
   increment (e.g. +7, matching the existing cadence) to keep them looking organic.

3. **Edit `src/data/engagements.ts`.** Append a new object to the `ENGAGEMENTS` array.
   Match the existing formatting exactly: underscore-separated numbers for ACV
   (`1_450_000`), ISO dates, and a trailing comma.

4. **Keep it internally consistent** (per `CLAUDE.md`): the ACV should be plausible for the
   segment, and progress should fit the status (e.g. `Onboarding` ⇒ low progress).

5. **Verify.** Run `npm run build`. The dashboard recomputes all rollups from this array,
   so no other file needs to change. Confirm the build is green.

6. **Offer the follow-up.** If the engagement is a `Renewal` or `At Risk`, offer to run the
   `renewal-sync` skill or hand off to the `engagement-health-analyst` agent to create an
   Asana task.

## Notes

- Do not hand-edit KPI numbers anywhere — they are derived in `src/lib/metrics.ts`.
- One record = one object. Don't reformat unrelated entries in the array.
