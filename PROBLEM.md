# Core Problem Spec — Mini ATS (Applicant Tracking)

> Day 2 — read this carefully before writing any code.
> The app is already partially built. Your job is to extend and complete it — not to rewrite it.

---

## 1. Domain context

Your company runs an internal recruiting operation. Recruiters post job openings and track candidates as they move through a defined pipeline: **Applied → Screening → Interview → Offer → Hired / Rejected**. Each job can carry multiple candidates at different stages simultaneously. Recruiters schedule interviews against candidates, log internal notes against job postings, and rely on a per-job summary of how many candidates are active in the pipeline so they can spot stalled or healthy roles at a glance.

The current codebase has a working Job module and a skeletal Candidate section. By end of Day 2 you should have a fully working candidate detail and management experience, a complete interview scheduling flow, a notes section on job postings, and tag support so jobs can be labelled by skill or department.

---

## 2. User stories

1. As a recruiter, I can view the jobs list and see at a glance each job's title, department, location, status, and how many candidates are currently active in the pipeline.
2. As a recruiter, I can open a job detail page and read the full description, current status, and a list of all candidates for that job, grouped or sorted by their pipeline stage.
3. As a recruiter, I can add a new candidate to a job — providing their name, email, and optionally a résumé URL and initial notes — so they enter the pipeline at the "Applied" stage.
4. As a recruiter, I can view a candidate detail page showing all of their information: name, email, stage, résumé link, notes, and any scheduled interviews.
5. As a recruiter, I can update a candidate's pipeline stage (e.g. advance them from Screening to Interview, or mark them as Rejected) to keep the pipeline accurate.
6. As a recruiter, I can schedule an interview for a candidate by specifying a date/time, duration, format (e.g. "video call"), and optionally assigning an interviewer from the user list.
7. As a recruiter, I can attach one or more tags to a job (e.g. "React", "remote", "senior") and filter the jobs list by tag so groups of related openings are easy to find.
8. As a recruiter, I can add internal notes to a job posting so the team can record observations or context that don't belong on a candidate record.

---

## 3. Data model

### Given (already in `prisma/schema.prisma`)

| Entity | Notes |
|---|---|
| **User** | Name, email. Seeded with 5 demo users; chosen via the nav switcher — no login required. |
| **Job** | The core entity. Has title, department, optional location, optional description, `JobStatus` enum (OPEN / PAUSED / CLOSED), and a `postedBy` relation to User. Fully built end-to-end — use it as your reference. |
| **Candidate** | Belongs to a Job. Has name, email, `Stage` enum (APPLIED / SCREENING / INTERVIEW / OFFER / HIRED / REJECTED), optional résumé URL, optional notes text. Schema complete; only a rough list view and a basic API route exist. |
| **Interview** | Belongs to a Candidate. Has `scheduledAt` (DateTime), `durationMinutes` (Int, default 60), optional `interviewerId` (→ User), optional `format` string, optional `notes` text. Model is in the schema — no UI or API yet. |
| **Note** | Belongs to a Job; authored by a User. Has `body` text. Model is in the schema — no UI or API yet. |

### You must add

| Entity | Notes |
|---|---|
| **Tag** | A short text label (e.g. "React", "remote", "senior"). Many-to-many relationship with Jobs — one job can have many tags; one tag can appear on many jobs. You design the schema. |

Add the `Tag` model to `prisma/schema.prisma`, create and apply a migration, and update the seed if needed.

---

## 4. Functional requirements

1. **Jobs list (`/jobs`)** — must show all jobs. Each row must display: title, department, location (if set), status badge, and a count of candidates currently active in the pipeline. Rows must link to the job detail page. The list must be filterable by at least **status**.
2. **Job detail page (`/jobs/[id]`)** — displays full job information: title, department, location, description, status, who posted it, tags, the candidate list for that job, and the Notes section.
3. **Candidate list on job detail** — candidates are listed with name, email, and their current stage. Each candidate links to their detail page. An empty state is shown when no candidates exist.
4. **Add candidate** — a form lets the current user add a candidate to a job. Required: name, email. Optional: résumé URL, notes. The candidate is created at the APPLIED stage. Submitting with missing required fields shows a validation error and does not navigate away.
5. **Candidate detail page (`/candidates/[id]`)** — shows full candidate information: name, email, stage, résumé URL (as a link), notes, the job they belong to (with a link back), and all scheduled interviews in chronological order.
6. **Stage update** — on the candidate detail page the current user can change the candidate's pipeline stage using a dropdown or button group. The stage is saved immediately without requiring a full page edit form.
7. **Edit candidate** — a form allows updating name, email, résumé URL, and notes. Submitting with missing required fields shows a validation error.
8. **Interview scheduling** — on the candidate detail page the current user can schedule a new interview: required fields are `scheduledAt` (date + time) and duration; optional fields are format and interviewer (chosen from the user list). Scheduled interviews appear on the candidate detail page sorted by date. Past interviews must be visually distinguishable from upcoming ones.
9. **Notes on a job** — the job detail page must show a dedicated **Notes** section where internal notes can be added and viewed. Each note shows the author name, timestamp, and body text. Notes appear in oldest-first order.
10. **Tags** — tags can be created and attached to jobs; tags can be removed from a job. The jobs list must support **filtering by tag**. Tags on a job are visible on both the list row and the detail page.
11. **Create / edit job forms** — these already exist. Ensure they also let the user manage tags (add/remove) when creating or editing a job.
12. **Validation** — all forms must validate input server-side (or client-side with server confirmation). Empty required fields, excessively long inputs, or invalid enum values must be rejected with a clear error message near the relevant field.
13. **Empty states** — pages and sections with no data (no jobs, no candidates, no interviews, no notes, no tags) must show a friendly empty state rather than a blank area.

---

## 5. Non-functional requirements

- **TypeScript** — all new code must be properly typed. Avoid `any`.
- **Accessibility** — interactive elements (buttons, links, form controls) must have accessible labels or visible text. All form fields must have associated `<label>` elements.
- **Validation feedback** — errors must appear near the relevant field and must not be silently swallowed.
- **Consistent conventions** — read the existing codebase before adding new files. Match the patterns already in use (file locations, naming, how data is fetched and mutated). The Job module is the canonical example to follow.
- **No regressions** — the existing Job module and the two passing tests (`npm test`) must continue to work after your changes.

---

## 6. UI requirements

- **Design quality** — the jobs list must be noticeably better than a raw plain table. Use cards or a structured table with badges and clear visual hierarchy. OPEN, PAUSED, and CLOSED jobs should look visually distinct at a glance.
- **Pipeline stage display** — candidate stages must use coloured, labelled badges so the pipeline position is scannable without reading the text closely.
- **Candidate detail page** — interviews must feel well-organised: a clear section header, interview cards showing date, duration, format, and interviewer, with visual distinction between upcoming and past interviews.
- **Notes section** — job notes should be visually distinguished from candidate information (different background, section label, or layout).
- **Responsive layout** — the app must look reasonable on a 1280 px desktop viewport. Perfect mobile responsiveness is not required, but obvious layout breakage is penalised.
- **Loading and error states** — forms should disable the submit button while a request is in flight and display any server error clearly.
- **Filters** — filter controls (by status, by tag) must be visible and usable; client-side filtering is acceptable.

---

## 7. Out of scope for Day 2

- Authentication, passwords, or OAuth — the existing `UserSwitcher` in the nav is the only identity mechanism.
- User roles or permissions — all users have identical capabilities today.
- Candidate duplicate detection or deduplication across jobs.
- Email notifications or calendar integrations.
- File upload for résumés — a plain URL field is sufficient.
- Markdown rendering in descriptions or notes (plain text is fine).
- Real-time updates (WebSockets, polling).
- Pagination — the seeded dataset is small enough to load all at once.
- Offer letter generation or document management.
- Reporting or aggregate analytics beyond the per-job candidate count.

---

## 8. Deliverables checklist — end of Day 2

Verify each item manually in the browser before you stop coding:

- [ ] `/jobs` shows all jobs with title, department, status badge, and active-candidate count; rows are clickable
- [ ] Status filter works on the jobs list
- [ ] `/jobs/[id]` loads a single job with all fields visible, including the candidate list and Notes section
- [ ] Candidates for a job are listed on the job detail page with name, email, and stage badge; each links to the candidate detail page
- [ ] A new candidate can be added to a job via a form; required-field validation shows inline errors
- [ ] `/candidates/[id]` loads a candidate with all fields: name, email, stage, résumé URL, notes, linked job, and scheduled interviews
- [ ] The stage dropdown / stage update control on the candidate detail page saves correctly
- [ ] An interview can be scheduled from the candidate detail page; it appears in the list sorted by date, with past interviews visually distinct
- [ ] The Notes section on the job detail page renders existing notes and accepts new ones
- [ ] Tags can be created, attached to a job, and removed; the tag filter works on the jobs list
- [ ] The two pre-existing tests still pass (`npm test`)
- [ ] No TypeScript errors (`npm run build` completes cleanly, or `tsc --noEmit` passes)

---

## 9. Codebase tour

Read [`docs/codebase-tour.md`](docs/codebase-tour.md) for an annotated walkthrough of every file — what is complete, what is partial, and what is intentionally left rough for you to improve.

Key things to know before you start:

- **Job** (`app/jobs/`) is the fully built reference entity. Read it first — it shows the file structure, mutation patterns (Server Actions in `app/jobs/actions.ts`), Zod validation (`lib/validation/job.ts`), and form component conventions used across the codebase. Start here before touching anything else.
- **Candidate** (`app/candidates/page.tsx`, `app/api/candidates/route.ts`) is partially built: there is a rough list page and a GET + POST API route, but no detail page, no edit, and no delete. The full candidate experience is yours to build out.
- **Interview** (`Interview` model in `prisma/schema.prisma`) exists in the schema but has no UI and no API. The interview scheduling UI on the candidate detail page is yours to build from scratch.
- **Note** (`Note` model in `prisma/schema.prisma`) exists in the schema but has no UI and no API. The job-level notes section is yours to build from scratch.
- **Tag** does not exist in the schema yet — you need to design the model and add it.
- `lib/session.ts` exposes `getCurrentUser()`, which returns the user selected in the nav switcher. Use this to set `postedById`, `authorId`, or `interviewerId` wherever the current user is relevant.
- Run `npm run dev` to start the dev server. Run `npm test` to run the test suite.
