import { z } from "zod";

export const tagLabelSchema = z
  .string()
  .min(1, "Tag cannot be empty")
  .max(40, "Tag must be at most 40 characters")
  .transform((s) => s.trim());

export function parseTagLabels(raw: string): string[] {
  const labels = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const label of labels) {
    const key = label.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(label);
    }
  }
  return unique;
}
