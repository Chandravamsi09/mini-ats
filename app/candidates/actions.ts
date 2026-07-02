"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionResult } from "@/lib/action-result";
import { prisma } from "@/lib/db";
import {
  DUPLICATE_PENDING_ERROR,
  resolveStageUpdate,
} from "@/lib/offer-approval";
import { revalidateOfferApprovalPaths } from "@/lib/offer-approval-paths";
import { recordStageChange } from "@/lib/stage-change-log";
import { getCurrentUser } from "@/lib/session";
import {
  candidateSchema,
  stageSchema,
} from "@/lib/validation/candidate";
import { interviewSchema } from "@/lib/validation/interview";
import {
  fieldErrorsFromZod,
  firstZodError,
} from "@/lib/validation/errors";
import { approvalTargetStageSchema } from "@/lib/validation/offer-request";

function candidateFields(formData: FormData) {
  return {
    name: formData.get("name"),
    email: formData.get("email"),
    resumeUrl: formData.get("resumeUrl") ?? "",
    notes: formData.get("notes") ?? "",
  };
}

export async function createCandidate(
  jobId: string,
  formData: FormData
): Promise<ActionResult> {
  const parsed = candidateSchema.safeParse(candidateFields(formData));
  if (!parsed.success) {
    return {
      ok: false,
      error: firstZodError(parsed.error),
      fieldErrors: fieldErrorsFromZod(parsed.error),
    };
  }

  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) return { ok: false, error: "Job not found" };

  const candidate = await prisma.candidate.create({
    data: {
      jobId,
      name: parsed.data.name,
      email: parsed.data.email,
      resumeUrl: parsed.data.resumeUrl || null,
      notes: parsed.data.notes || null,
      stage: "APPLIED",
    },
  });

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${jobId}`);
  revalidatePath("/candidates");
  redirect(`/candidates/${candidate.id}`);
}

export async function updateCandidate(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const parsed = candidateSchema.safeParse(candidateFields(formData));
  if (!parsed.success) {
    return {
      ok: false,
      error: firstZodError(parsed.error),
      fieldErrors: fieldErrorsFromZod(parsed.error),
    };
  }

  const existing = await prisma.candidate.findUnique({ where: { id } });
  if (!existing) return { ok: false, error: "Candidate not found" };

  await prisma.candidate.update({
    where: { id },
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      resumeUrl: parsed.data.resumeUrl || null,
      notes: parsed.data.notes || null,
    },
  });

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${existing.jobId}`);
  revalidatePath("/candidates");
  revalidatePath(`/candidates/${id}`);
  redirect(`/candidates/${id}`);
}

export async function updateCandidateStage(
  id: string,
  stage: string
): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };

  const parsed = stageSchema.safeParse(stage);
  if (!parsed.success) {
    return { ok: false, error: firstZodError(parsed.error) };
  }

  const existing = await prisma.candidate.findUnique({ where: { id } });
  if (!existing) return { ok: false, error: "Candidate not found" };

  const resolution = resolveStageUpdate(user.role, parsed.data);

  if (resolution === "pending_request") {
    const targetParsed = approvalTargetStageSchema.safeParse(parsed.data);
    if (!targetParsed.success) {
      return { ok: false, error: firstZodError(targetParsed.error) };
    }

    const existingPending = await prisma.offerRequest.findFirst({
      where: { candidateId: id, status: "PENDING" },
    });
    if (existingPending) {
      return { ok: false, error: DUPLICATE_PENDING_ERROR };
    }

    await prisma.offerRequest.create({
      data: {
        candidateId: id,
        requestedById: user.id,
        targetStage: targetParsed.data,
        status: "PENDING",
      },
    });

    revalidateOfferApprovalPaths(id, existing.jobId);
    return { ok: true, pendingApproval: true };
  }

  await prisma.candidate.update({
    where: { id },
    data: { stage: parsed.data },
  });

  await recordStageChange({
    candidateId: id,
    fromStage: existing.stage,
    toStage: parsed.data,
    changedById: user.id,
  });

  revalidateOfferApprovalPaths(id, existing.jobId);
  return { ok: true };
}

export async function scheduleInterview(
  candidateId: string,
  formData: FormData
): Promise<ActionResult> {
  const parsed = interviewSchema.safeParse({
    scheduledAt: formData.get("scheduledAt"),
    durationMinutes: formData.get("durationMinutes"),
    format: formData.get("format") ?? "",
    interviewerId: formData.get("interviewerId") ?? "",
  });
  if (!parsed.success) {
    return {
      ok: false,
      error: firstZodError(parsed.error),
      fieldErrors: fieldErrorsFromZod(parsed.error),
    };
  }

  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateId },
  });
  if (!candidate) return { ok: false, error: "Candidate not found" };

  await prisma.interview.create({
    data: {
      candidateId,
      scheduledAt: parsed.data.scheduledAt,
      durationMinutes: parsed.data.durationMinutes,
      format: parsed.data.format || null,
      interviewerId: parsed.data.interviewerId || null,
    },
  });

  revalidatePath(`/candidates/${candidateId}`);
  return { ok: true };
}
