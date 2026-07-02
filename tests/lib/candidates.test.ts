import { describe, it, expect } from "vitest";
import { countActiveCandidates, isActiveStage } from "@/lib/candidates";

describe("isActiveStage", () => {
  it("treats applied and screening as active", () => {
    expect(isActiveStage("APPLIED")).toBe(true);
    expect(isActiveStage("SCREENING")).toBe(true);
    expect(isActiveStage("INTERVIEW")).toBe(true);
    expect(isActiveStage("OFFER")).toBe(true);
  });

  it("treats hired and rejected as inactive", () => {
    expect(isActiveStage("HIRED")).toBe(false);
    expect(isActiveStage("REJECTED")).toBe(false);
  });
});

describe("countActiveCandidates", () => {
  it("excludes hired and rejected from the active count", () => {
    expect(
      countActiveCandidates([
        { stage: "HIRED" },
        { stage: "HIRED" },
        { stage: "REJECTED" },
      ])
    ).toBe(0);
  });
});
