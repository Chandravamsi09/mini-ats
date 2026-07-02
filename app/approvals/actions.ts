"use server";

import { prisma } from "@/lib/db";
import type { ActionResult } from "@/lib/action-result";
import {
  DUPLICATE_PENDING_ERROR,
  validateCanReview,
} from "@/lib/offer-approval";
import { revalidateOfferApprovalPaths } from "@/lib/offer-approval-paths";
import { recordStageChange } from "@/lib/stage-change-log";
import { isHiringManager } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";
import { firstZodError } from "@/lib/validation/errors";
import {
  approvalTargetStageSchema,
  candidateIdSchema,
  rejectionReasonSchema,
  requestIdSchema,
} from "@/lib/validation/offer-request";

async function getPendingRequestForCandidate(candidateId: string) {
  return prisma.offerRequest.findFirst({
    where: { candidateId, status: "PENDING" },
  });
}

export async function requestOfferApproval(
  candidateId: string,
  targetStage: string
): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };

  const candidateParsed = candidateIdSchema.safeParse(candidateId);
  if (!candidateParsed.success) {
    return { ok: false, error: firstZodError(candidateParsed.error) };
  }

  const stageParsed = approvalTargetStageSchema.safeParse(targetStage);
  if (!stageParsed.success) {
    return { ok: false, error: firstZodError(stageParsed.error) };
  }

  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateParsed.data },
  });
  if (!candidate) return { ok: false, error: "Candidate not found" };

  const existingPending = await getPendingRequestForCandidate(
    candidateParsed.data
  );
  if (existingPending) {
    return { ok: false, error: DUPLICATE_PENDING_ERROR };
  }

  await prisma.offerRequest.create({
    data: {
      candidateId: candidateParsed.data,
      requestedById: user.id,
      targetStage: stageParsed.data,
      status: "PENDING",
    },
  });

  revalidateOfferApprovalPaths(candidate.id, candidate.jobId);
  return { ok: true, pendingApproval: true };
}

export async function approveOfferRequest(
  requestId: string
): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };
  if (!isHiringManager(user)) {
    return { ok: false, error: "Only Hiring Managers can approve offer requests" };
  }

  const idParsed = requestIdSchema.safeParse(requestId);
  if (!idParsed.success) {
    return { ok: false, error: firstZodError(idParsed.error) };
  }

  const request = await prisma.offerRequest.findUnique({
    where: { id: idParsed.data },
    include: { candidate: true },
  });
  if (!request) return { ok: false, error: "Offer request not found" };
  if (request.status !== "PENDING") {
    return { ok: false, error: "Offer request is no longer pending" };
  }

  const reviewCheck = validateCanReview(user.id, request.requestedById);
  if (!reviewCheck.ok) return reviewCheck;

  const reviewedAt = new Date();

  await prisma.$transaction([
    prisma.candidate.update({
      where: { id: request.candidateId },
      data: { stage: request.targetStage },
    }),
    prisma.offerRequest.update({
      where: { id: request.id },
      data: {
        status: "APPROVED",
        reviewedById: user.id,
        reviewedAt,
      },
    }),
    prisma.stageChangeLog.create({
      data: {
        candidateId: request.candidateId,
        fromStage: request.candidate.stage,
        toStage: request.targetStage,
        changedById: user.id,
        message: "Offer request approved",
      },
    }),
  ]);

  revalidateOfferApprovalPaths(
    request.candidateId,
    request.candidate.jobId
  );
  return { ok: true };
}

export async function rejectOfferRequest(
  requestId: string,
  rejectionReason?: string
): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };
  if (!isHiringManager(user)) {
    return { ok: false, error: "Only Hiring Managers can reject offer requests" };
  }

  const idParsed = requestIdSchema.safeParse(requestId);
  if (!idParsed.success) {
    return { ok: false, error: firstZodError(idParsed.error) };
  }

  const reasonParsed = rejectionReasonSchema.safeParse(rejectionReason ?? "");
  if (!reasonParsed.success) {
    return {
      ok: false,
      error: firstZodError(reasonParsed.error),
      fieldErrors: { rejectionReason: firstZodError(reasonParsed.error) },
    };
  }

  const request = await prisma.offerRequest.findUnique({
    where: { id: idParsed.data },
    include: { candidate: true },
  });
  if (!request) return { ok: false, error: "Offer request not found" };
  if (request.status !== "PENDING") {
    return { ok: false, error: "Offer request is no longer pending" };
  }

  const reviewCheck = validateCanReview(user.id, request.requestedById);
  if (!reviewCheck.ok) return reviewCheck;

  const reason =
    reasonParsed.data && reasonParsed.data !== ""
      ? reasonParsed.data
      : null;

  await prisma.offerRequest.update({
    where: { id: request.id },
    data: {
      status: "REJECTED",
      rejectionReason: reason,
      reviewedById: user.id,
      reviewedAt: new Date(),
    },
  });

  revalidateOfferApprovalPaths(
    request.candidateId,
    request.candidate.jobId
  );
  return { ok: true };
}
