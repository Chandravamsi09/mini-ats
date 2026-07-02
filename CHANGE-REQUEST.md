# Change Request — Mini ATS: Hiring Manager Role & Offer Approval Workflow

> ADMIN-SIDE DOCUMENT — sealed until end of Day 2.
> DO NOT include in the intern-facing repo or push to `problem/applicant-tracking`.

---

## Subject

Introduce a **Hiring Manager** role and require explicit Hiring Manager approval before any candidate can be moved to the Offer or Hired stage.

---

## Background

The recruiting team has flagged that offers are occasionally extended to candidates before the hiring manager has formally signed off — creating awkward situations when an offer has to be walked back. To put a lightweight gate in place, the business wants a named "Hiring Manager" role in the system. Only a Hiring Manager may approve the final step of moving a candidate to OFFER or HIRED status. Regular recruiters continue to move candidates through the earlier stages (Applied, Screening, Interview) without restriction, but when they want to extend an offer, they submit a request that sits in a queue until a Hiring Manager acts on it. The system should also maintain a full change history on each candidate so the pipeline movement is auditable.

---

## What's changing

- **Two user roles are introduced:** "Hiring Manager" and "Recruiter". Every existing user becomes one or the other. At least two of the five seeded demo users should be designated Hiring Managers; the rest are Recruiters.
- **Moving a candidate to OFFER or HIRED now requires approval.** When a Recruiter tries to advance a candidate to the OFFER or HIRED stage, instead of the change taking effect immediately, the system records a pending offer request and the candidate's stage does not change until a Hiring Manager acts on it.
- **Hiring Managers see an approval queue.** A dedicated page (or clearly marked section of the app) lists all pending offer requests. Each entry should show the candidate name, the job they applied for, the recruiter who submitted the request, and when the request was made. Hiring Managers can approve or reject each request. Rejections should accept an optional written comment explaining the decision.
- **Approving an offer request advances the candidate's stage.** The stage change (to OFFER or HIRED, whichever was requested) should only take effect at the moment of approval — not when the Recruiter submits the request.
- **A Hiring Manager acting on their own offer request is not allowed.** If a Hiring Manager submits an offer request for a candidate, a different Hiring Manager must approve it. A Hiring Manager cannot self-approve.
- **Earlier pipeline stages are unaffected.** Recruiters can still move candidates freely between Applied, Screening, and Interview without any approval step. The REJECTED stage is also unaffected — any user can mark a candidate as Rejected directly.
- **The approval queue is filterable** by status: Pending, Approved, Rejected.
- **(Stretch goal) Candidate history log.** Each candidate gains a "History" tab on their detail page showing a chronological log of every stage change — who changed it, from what stage to what stage, and when. This is explicitly a stretch goal. Prioritise the role system and the approval queue first.

---

## Acceptance criteria

1. A logged-in Recruiter who attempts to move a candidate to the OFFER or HIRED stage sees a "Request offer approval" confirmation rather than an immediate stage change; the candidate's stage does not change.
2. After submitting an offer request, the candidate detail page clearly indicates that an offer is pending approval (e.g. a badge or note visible to all users).
3. The approval queue page is accessible to Hiring Managers and lists all pending offer requests, showing at minimum: candidate name, job title, requesting recruiter's name, and time of request.
4. A Hiring Manager can approve a pending offer request, at which point the candidate's stage changes to the requested value (OFFER or HIRED) and the request is marked Approved.
5. A Hiring Manager can reject a pending offer request with an optional written reason; the candidate's stage does not change and the request is marked Rejected.
6. A Hiring Manager cannot approve or reject an offer request that they themselves submitted.
7. The approval queue can be filtered by request status (Pending / Approved / Rejected).
8. *(Stretch)* The History tab on a candidate detail page shows a chronological log of stage changes, including who made the change, the previous stage, the new stage, and the timestamp.

---

## What you must NOT break

- All Day-2 features must continue to work for a user with the Hiring Manager role (browsing jobs, adding candidates, scheduling interviews, posting job notes, managing tags, filtering the jobs list).
- Recruiters must still be able to move candidates freely through the APPLIED, SCREENING, and INTERVIEW stages, and mark candidates as REJECTED, without any approval step.
- The pre-seeded jobs, candidates, interviews, and notes must still be visible and navigable.
- The example tests that shipped with the repo (`npm test`) must still pass.

---

## Suggested order of operations

This is a hint, not a mandate. Translate these PM bullets into engineering tasks yourself.

1. Decide where roles live (the User record, a separate table, or a cookie value) and add that to the data model first — everything else depends on it. Update the seed so some users are Hiring Managers and the rest are Recruiters.
2. Update the session layer so the rest of the app can ask "what role is the current user?".
3. Add an offer-request entity to the data model (who requested, which candidate, the target stage, current status, optional rejection comment, timestamps).
4. Gate the "advance to OFFER or HIRED" action: Recruiters route through the request; Hiring Managers can still act directly as the approving party (though they still cannot self-approve).
5. Build the approval queue page — display pending requests, wire up approve and reject actions, enforce the self-approval rule.
6. Add the pending-offer indicator to the candidate detail page.
7. *(Stretch)* Add a stage-change audit table and populate it on every stage transition; render it as a History tab on the candidate detail page.
