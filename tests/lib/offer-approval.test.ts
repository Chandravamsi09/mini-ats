import { describe, it, expect } from "vitest";
import {
  DUPLICATE_PENDING_ERROR,
  resolveStageUpdate,
  validateCanReview,
} from "@/lib/offer-approval";
import { canDirectlySetStage } from "@/lib/roles";

describe("resolveStageUpdate", () => {
  it("returns direct for recruiter early pipeline and rejected stages", () => {
    expect(resolveStageUpdate("RECRUITER", "APPLIED")).toBe("direct");
    expect(resolveStageUpdate("RECRUITER", "SCREENING")).toBe("direct");
    expect(resolveStageUpdate("RECRUITER", "INTERVIEW")).toBe("direct");
    expect(resolveStageUpdate("RECRUITER", "REJECTED")).toBe("direct");
  });

  it("returns pending_request for recruiter OFFER and HIRED", () => {
    expect(resolveStageUpdate("RECRUITER", "OFFER")).toBe("pending_request");
    expect(resolveStageUpdate("RECRUITER", "HIRED")).toBe("pending_request");
  });

  it("returns direct for hiring manager on all stages", () => {
    const stages = [
      "APPLIED",
      "SCREENING",
      "INTERVIEW",
      "OFFER",
      "HIRED",
      "REJECTED",
    ] as const;
    for (const stage of stages) {
      expect(resolveStageUpdate("HIRING_MANAGER", stage)).toBe("direct");
    }
  });
});

describe("canDirectlySetStage (recruiter offer path)", () => {
  it("returns false for recruiter OFFER/HIRED", () => {
    expect(canDirectlySetStage("RECRUITER", "OFFER")).toBe(false);
    expect(canDirectlySetStage("RECRUITER", "HIRED")).toBe(false);
  });
});

describe("DUPLICATE_PENDING_ERROR", () => {
  it("is a non-empty user-facing message", () => {
    expect(DUPLICATE_PENDING_ERROR.length).toBeGreaterThan(0);
    expect(DUPLICATE_PENDING_ERROR.toLowerCase()).toContain("pending");
  });
});

describe("validateCanReview", () => {
  it("returns false when reviewer is the requester", () => {
    expect(validateCanReview("user-a", "user-a")).toEqual({
      ok: false,
      error: "You cannot approve or reject your own offer request",
    });
  });

  it("returns true when reviewer differs from requester", () => {
    expect(validateCanReview("user-a", "user-b")).toEqual({ ok: true });
  });
});

describe("resolveStageUpdate aligns with canDirectlySetStage", () => {
  const roles = ["RECRUITER", "HIRING_MANAGER"] as const;
  const stages = [
    "APPLIED",
    "SCREENING",
    "INTERVIEW",
    "OFFER",
    "HIRED",
    "REJECTED",
  ] as const;

  it("pending_request iff canDirectlySetStage is false", () => {
    for (const role of roles) {
      for (const stage of stages) {
        const resolution = resolveStageUpdate(role, stage);
        const direct = canDirectlySetStage(role, stage);
        if (direct) {
          expect(resolution).toBe("direct");
        } else {
          expect(resolution).toBe("pending_request");
        }
      }
    }
  });
});
