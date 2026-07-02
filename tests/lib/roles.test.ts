import { describe, it, expect } from "vitest";
import {
  canDirectlySetStage,
  canReviewOfferRequest,
  isHiringManager,
  isHiringManagerRole,
  isRecruiter,
  isRecruiterRole,
  requiresOfferApproval,
} from "@/lib/roles";

describe("requiresOfferApproval", () => {
  it("returns true for OFFER and HIRED", () => {
    expect(requiresOfferApproval("OFFER")).toBe(true);
    expect(requiresOfferApproval("HIRED")).toBe(true);
  });

  it("returns false for APPLIED, SCREENING, INTERVIEW, and REJECTED", () => {
    expect(requiresOfferApproval("APPLIED")).toBe(false);
    expect(requiresOfferApproval("SCREENING")).toBe(false);
    expect(requiresOfferApproval("INTERVIEW")).toBe(false);
    expect(requiresOfferApproval("REJECTED")).toBe(false);
  });
});

describe("canDirectlySetStage", () => {
  it("returns false for RECRUITER moving to OFFER or HIRED", () => {
    expect(canDirectlySetStage("RECRUITER", "OFFER")).toBe(false);
    expect(canDirectlySetStage("RECRUITER", "HIRED")).toBe(false);
  });

  it("returns true for RECRUITER moving to APPLIED, SCREENING, INTERVIEW, or REJECTED", () => {
    expect(canDirectlySetStage("RECRUITER", "APPLIED")).toBe(true);
    expect(canDirectlySetStage("RECRUITER", "SCREENING")).toBe(true);
    expect(canDirectlySetStage("RECRUITER", "INTERVIEW")).toBe(true);
    expect(canDirectlySetStage("RECRUITER", "REJECTED")).toBe(true);
  });

  it("returns true for HIRING_MANAGER for all stages", () => {
    const stages = [
      "APPLIED",
      "SCREENING",
      "INTERVIEW",
      "OFFER",
      "HIRED",
      "REJECTED",
    ] as const;
    for (const stage of stages) {
      expect(canDirectlySetStage("HIRING_MANAGER", stage)).toBe(true);
    }
  });
});

describe("canReviewOfferRequest", () => {
  it("returns false when reviewer is the requester", () => {
    expect(canReviewOfferRequest("user-1", "user-1")).toBe(false);
  });

  it("returns true when reviewer is different from requester", () => {
    expect(canReviewOfferRequest("user-1", "user-2")).toBe(true);
  });
});

describe("isHiringManager / isRecruiter", () => {
  it("identifies hiring managers", () => {
    expect(isHiringManager({ id: "1", role: "HIRING_MANAGER" })).toBe(true);
    expect(isRecruiter({ id: "1", role: "HIRING_MANAGER" })).toBe(false);
  });

  it("identifies recruiters", () => {
    expect(isRecruiter({ id: "1", role: "RECRUITER" })).toBe(true);
    expect(isHiringManager({ id: "1", role: "RECRUITER" })).toBe(false);
  });
});

describe("isRecruiterRole / isHiringManagerRole", () => {
  it("checks role without a user object", () => {
    expect(isRecruiterRole("RECRUITER")).toBe(true);
    expect(isRecruiterRole("HIRING_MANAGER")).toBe(false);
    expect(isHiringManagerRole("HIRING_MANAGER")).toBe(true);
    expect(isHiringManagerRole("RECRUITER")).toBe(false);
  });
});
