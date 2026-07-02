import { describe, it, expect } from "vitest";
import {
  approvalTargetStageSchema,
  candidateIdSchema,
  rejectionReasonSchema,
  requestIdSchema,
} from "@/lib/validation/offer-request";

describe("approvalTargetStageSchema", () => {
  it("accepts OFFER and HIRED", () => {
    expect(approvalTargetStageSchema.safeParse("OFFER").success).toBe(true);
    expect(approvalTargetStageSchema.safeParse("HIRED").success).toBe(true);
  });

  it("rejects APPLIED, SCREENING, INTERVIEW, and REJECTED", () => {
    expect(approvalTargetStageSchema.safeParse("APPLIED").success).toBe(false);
    expect(approvalTargetStageSchema.safeParse("SCREENING").success).toBe(
      false
    );
    expect(approvalTargetStageSchema.safeParse("INTERVIEW").success).toBe(
      false
    );
    expect(approvalTargetStageSchema.safeParse("REJECTED").success).toBe(false);
  });
});

describe("candidateIdSchema", () => {
  it("rejects empty candidate id", () => {
    expect(candidateIdSchema.safeParse("").success).toBe(false);
  });

  it("accepts non-empty candidate id", () => {
    expect(candidateIdSchema.safeParse("cuid123").success).toBe(true);
  });
});

describe("requestIdSchema", () => {
  it("rejects empty request id", () => {
    expect(requestIdSchema.safeParse("").success).toBe(false);
  });
});

describe("rejectionReasonSchema", () => {
  it("accepts empty or omitted reason", () => {
    expect(rejectionReasonSchema.safeParse("").success).toBe(true);
    expect(rejectionReasonSchema.safeParse(undefined).success).toBe(true);
  });

  it("rejects reason longer than 500 characters", () => {
    expect(rejectionReasonSchema.safeParse("x".repeat(501)).success).toBe(
      false
    );
  });
});
