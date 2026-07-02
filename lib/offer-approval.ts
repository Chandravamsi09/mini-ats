import type { Stage, UserRole } from "@/lib/generated/prisma";
import { canDirectlySetStage, canReviewOfferRequest } from "@/lib/roles";

export type StageUpdateResolution = "direct" | "pending_request";

/** How a stage change should be applied for a given role and target stage. */
export function resolveStageUpdate(
  role: UserRole,
  targetStage: Stage
): StageUpdateResolution {
  if (canDirectlySetStage(role, targetStage)) return "direct";
  return "pending_request";
}

export function validateCanReview(
  reviewerUserId: string,
  requestedById: string
): { ok: true } | { ok: false; error: string } {
  if (!canReviewOfferRequest(reviewerUserId, requestedById)) {
    return {
      ok: false,
      error: "You cannot approve or reject your own offer request",
    };
  }
  return { ok: true };
}

export const DUPLICATE_PENDING_ERROR =
  "An offer approval request is already pending for this candidate";
