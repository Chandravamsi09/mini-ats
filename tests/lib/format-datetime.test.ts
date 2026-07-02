import { describe, it, expect } from "vitest";
import {
  formatDisplayDateTime,
  formatDisplayInterviewDateTime,
} from "@/lib/format-datetime";

describe("formatDisplayDateTime", () => {
  it("formats in UTC regardless of runtime timezone", () => {
    const iso = "2026-05-19T10:50:00.000Z";
    expect(formatDisplayDateTime(iso)).toBe("May 19, 2026, 10:50 AM");
    expect(formatDisplayDateTime(new Date(iso))).toBe(
      formatDisplayDateTime(iso)
    );
  });
});

describe("formatDisplayInterviewDateTime", () => {
  it("uses a middle dot before the time", () => {
    const formatted = formatDisplayInterviewDateTime("2026-05-20T10:00:00.000Z");
    expect(formatted).toContain(" · ");
    expect(formatted).toContain("May 20, 2026");
  });
});
