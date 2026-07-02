import type { Stage, UserRole } from "@/lib/generated/prisma";

/** Minimal user shape for role checks. */
export type RoleUser = {
  id: string;
  role: UserRole;
};

export function isHiringManager(user: RoleUser): boolean {
  return user.role === "HIRING_MANAGER";
}

export function isRecruiter(user: RoleUser): boolean {
  return user.role === "RECRUITER";
}

/** Role-only check (no user id required). */
export function isRecruiterRole(role: UserRole): boolean {
  return role === "RECRUITER";
}

export function isHiringManagerRole(role: UserRole): boolean {
  return role === "HIRING_MANAGER";
}

/** Target stages that go through the offer-approval workflow for recruiters. */
export function requiresOfferApproval(stage: Stage): boolean {
  return stage === "OFFER" || stage === "HIRED";
}

/**
 * Whether the current user may apply a stage change immediately (no pending request).
 * Recruiters: direct for APPLIED, SCREENING, INTERVIEW, REJECTED only.
 * Hiring Managers: direct for all stages.
 */
export function canDirectlySetStage(role: UserRole, stage: Stage): boolean {
  if (role === "HIRING_MANAGER") return true;
  return !requiresOfferApproval(stage);
}

/** Hiring Managers cannot approve or reject their own offer requests. */
export function canReviewOfferRequest(
  reviewerUserId: string,
  requestedById: string
): boolean {
  return reviewerUserId !== requestedById;
}
