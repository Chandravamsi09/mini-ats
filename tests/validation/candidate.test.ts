import { describe, it, expect } from "vitest";
import { candidateSchema } from "@/lib/validation/candidate";

describe("candidateSchema", () => {
  it("accepts a valid candidate", () => {
    const result = candidateSchema.safeParse({
      name: "Arjun Mehta",
      email: "arjun@example.com",
      resumeUrl: "https://cdn.example.com/resume.pdf",
      notes: "Strong portfolio.",
    });
    expect(result.success).toBe(true);
  });

  it("accepts empty optional fields", () => {
    const result = candidateSchema.safeParse({
      name: "Arjun Mehta",
      email: "arjun@example.com",
      resumeUrl: "",
      notes: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = candidateSchema.safeParse({
      name: "Arjun Mehta",
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid resume URL", () => {
    const result = candidateSchema.safeParse({
      name: "Arjun Mehta",
      email: "arjun@example.com",
      resumeUrl: "not-a-url",
    });
    expect(result.success).toBe(false);
  });
});
