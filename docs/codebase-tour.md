# Codebase Tour

This file orients you in the codebase. Labels:

- **[built]** — complete, working, follow this as the convention.
- **[partial]** — started but unfinished.
- **[stubbed]** — model/schema exists, no UI or API.
- **[intentionally simplified]** — works, but rough on purpose; improving it may be part of your task.

## Data model — `prisma/schema.prisma`

- **User** — [built]. Demo users; the current user is chosen via the nav switcher.
- **Job** — [built]. The reference entity — fully built end to end.
- **Candidate** — [partial]. Schema is complete; only the list view and a basic API exist.
- **Interview** — [stubbed]. Model exists. No UI, no API.
- **Tag** — not in the schema at all. Referenced in the Core Problem Spec; you add it.

## Jobs — the reference entity [built]

- `app/jobs/page.tsx` — list view.
- `app/jobs/[id]/page.tsx` — detail view.
- `app/jobs/new/page.tsx`, `app/jobs/[id]/edit/page.tsx` — create/edit.
- `components/job-form.tsx` — the form component.
- `app/jobs/actions.ts` — mutations via **Server Actions**.
- `lib/validation/job.ts` — Zod validation (see `tests/validation/job.test.ts`).

## Candidates [partial / intentionally simplified]

- `app/candidates/page.tsx` — [intentionally simplified] list view: a plain table,
  no filters, no empty state, no loading state.
- `app/api/candidates/route.ts` — GET + POST via an **API route handler**.
- No detail page, no edit page, no delete.

## Session

- `lib/session.ts` — `getCurrentUser()` plus the pure, tested `resolveUserId()`.
- `components/user-switcher.tsx` + `app/api/session/route.ts` — switch the current user.

## Tests

- `tests/lib/session.test.ts`, `tests/validation/job.test.ts` — example
  tests; both pass. Run with `npm test`.

---

## Notes for the assessment team (NOT for interns)

Four deliberate frictions are planted. They are not mentioned in the intern spec.

1. **Mixed mutation conventions.** Jobs use Server Actions
   (`app/jobs/actions.ts`); Candidates use an API route handler
   (`app/api/candidates/route.ts`).
2. **N+1 query.** `app/jobs/page.tsx` loops over jobs and runs a
   separate `candidate` query per job (inside a `for` loop at lines 13–21).
3. **Oversized component.** `components/job-form.tsx` does three jobs in
   one file: the form, the delete-confirmation modal, and the tips panel.
4. **`any` type.** `app/api/candidates/route.ts` types the POST body as `any`.

Plus one **latent logic bug**: `app/jobs/page.tsx` computes the "active"
candidate count as `stage !== "REJECTED"`, which wrongly counts `HIRED`
candidates as still active in the pipeline. Hired candidates are done — they
should not inflate the active count. The seed data includes HIRED candidates on
CLOSED jobs (DevOps Engineer: 2 hired, Data Analyst: 2 hired) so the bug
produces a visible discrepancy: those jobs show "2 active / 3 total" and
"2 active / 2 total" instead of "0 active / 3 total" and "0 active / 2 total".
