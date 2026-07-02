import { z } from "zod";

export const candidateIdSchema = z
  .string()
  .min(1, "Candidate is required");

export const requestIdSchema = z.string().min(1, "Request is required");

export const approvalTargetStageSchema = z.enum(["OFFER", "HIRED"], {
  error: "Target stage must be OFFER or HIRED",
});

export const rejectionReasonSchema = z
  .union([
    z.literal(""),
    z
      .string()
      .trim()
      .max(500, "Rejection reason must be at most 500 characters"),
  ])
  .optional();

export type ApprovalTargetStage = z.infer<typeof approvalTargetStageSchema>;
