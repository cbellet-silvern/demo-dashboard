---
name: renewal-sync
description: >-
  Turn upcoming engagement renewals and at-risk accounts into tracked Asana tasks. Use
  when the user says "sync renewals to Asana", "create tasks for renewals", or before a
  renewals review. Reads the dashboard data, then creates one Asana task per account
  after confirmation.
---

# Sync renewals & at-risk accounts to Asana

Bridges the dashboard's engagement data with the revenue team's Asana project so nothing
slips through the cracks.

## Steps

1. **Identify the accounts.** Read `src/data/engagements.ts`. Select engagements where:
   - `status` is `Renewal`, **or**
   - `status` is `At Risk` or `health` is `Critical`, **or**
   - the `renewalDate` is within the next 60 days of today.

2. **Build a task plan.** For each selected account, draft an Asana task:
   - **Title:** `Renewal · <client> · <ACV>` (or `At-risk · <client>` for risk-only).
   - **Due date:** the engagement's `renewalDate`.
   - **Assignee:** the engagement `owner` (match by name; if no match, leave unassigned
     and note it).
   - **Notes:** ID, segment, product line, health, ACV, and the specific risk signal.

3. **Find the project.** Use the Asana tools to locate the revenue team's project (search
   for "Renewals" or "Revenue"). If you can't determine it, ask the user which project.

4. **Confirm before writing.** Show the full task plan as a table and ask the user to
   approve. Creating Asana tasks is an outward-facing action — never create without an
   explicit go-ahead.

5. **Create the tasks** with the Asana MCP tools, then report back a list of the created
   tasks with their links.

6. **Avoid duplicates.** Before creating, search existing tasks for the same client +
   renewal date and skip or update rather than duplicate.

## Notes

- This skill is read-only against the codebase — it does not edit `src/`.
- The `engagement-health-analyst` agent can do the prioritization step for you if the user
  wants a ranked view first.
