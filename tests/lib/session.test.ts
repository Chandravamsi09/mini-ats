import { describe, it, expect } from "vitest";
import { resolveUserId } from "@/lib/session";

describe("resolveUserId", () => {
  it("returns the cookie value when it is a known user id", () => {
    expect(resolveUserId("u2", ["u1", "u2", "u3"])).toBe("u2");
  });

  it("falls back to the first user when the cookie id is unknown", () => {
    expect(resolveUserId("ghost", ["u1", "u2"])).toBe("u1");
  });

  it("falls back to the first user when there is no cookie", () => {
    expect(resolveUserId(undefined, ["u1", "u2"])).toBe("u1");
  });

  it("returns null when there are no users", () => {
    expect(resolveUserId(undefined, [])).toBe(null);
  });
});
