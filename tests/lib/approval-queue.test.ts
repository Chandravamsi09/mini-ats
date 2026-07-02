import { describe, it, expect } from "vitest";
import {
  parseOfferRequestStatusFilter,
  toPrismaStatusFilter,
} from "@/lib/approval-queue";

describe("parseOfferRequestStatusFilter", () => {
  it("defaults to PENDING when missing or invalid", () => {
    expect(parseOfferRequestStatusFilter(undefined)).toBe("PENDING");
    expect(parseOfferRequestStatusFilter("invalid")).toBe("PENDING");
  });

  it("accepts ALL, PENDING, APPROVED, and REJECTED", () => {
    expect(parseOfferRequestStatusFilter("ALL")).toBe("ALL");
    expect(parseOfferRequestStatusFilter("PENDING")).toBe("PENDING");
    expect(parseOfferRequestStatusFilter("APPROVED")).toBe("APPROVED");
    expect(parseOfferRequestStatusFilter("REJECTED")).toBe("REJECTED");
  });
});

describe("toPrismaStatusFilter", () => {
  it("returns undefined for ALL", () => {
    expect(toPrismaStatusFilter("ALL")).toBeUndefined();
  });

  it("returns the status for specific filters", () => {
    expect(toPrismaStatusFilter("PENDING")).toBe("PENDING");
    expect(toPrismaStatusFilter("APPROVED")).toBe("APPROVED");
    expect(toPrismaStatusFilter("REJECTED")).toBe("REJECTED");
  });
});
