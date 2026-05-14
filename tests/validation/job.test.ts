import { describe, it, expect } from "vitest";
import { jobSchema } from "@/lib/validation/job";

describe("jobSchema", () => {
  it("accepts a valid job", () => {
    const result = jobSchema.safeParse({
      title: "Senior Frontend Engineer",
      department: "Engineering",
      location: "Bangalore",
      description: "Build customer-facing React applications.",
      status: "OPEN",
    });
    expect(result.success).toBe(true);
  });

  it("accepts an empty location and description", () => {
    const result = jobSchema.safeParse({
      title: "Product Manager",
      department: "Product",
      location: "",
      description: "",
      status: "OPEN",
    });
    expect(result.success).toBe(true);
  });

  it("accepts PAUSED and CLOSED statuses", () => {
    expect(
      jobSchema.safeParse({
        title: "DevOps Engineer",
        department: "Engineering",
        status: "PAUSED",
      }).success
    ).toBe(true);
    expect(
      jobSchema.safeParse({
        title: "DevOps Engineer",
        department: "Engineering",
        status: "CLOSED",
      }).success
    ).toBe(true);
  });

  it("rejects an invalid status", () => {
    const result = jobSchema.safeParse({
      title: "DevOps Engineer",
      department: "Engineering",
      status: "ARCHIVED",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a title shorter than 3 characters", () => {
    const result = jobSchema.safeParse({
      title: "AB",
      department: "Engineering",
      status: "OPEN",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a department shorter than 2 characters", () => {
    const result = jobSchema.safeParse({
      title: "Frontend Engineer",
      department: "E",
      status: "OPEN",
    });
    expect(result.success).toBe(false);
  });
});
