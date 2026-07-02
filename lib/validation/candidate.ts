import { z } from "zod";

export const candidateSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(120, "Name must be at most 120 characters"),
  email: z.string().email("Enter a valid email address"),
  resumeUrl: z
    .union([
      z.literal(""),
      z.string().url("Enter a valid URL").max(500, "URL must be at most 500 characters"),
    ])
    .optional(),
  notes: z
    .string()
    .max(2000, "Notes must be at most 2000 characters")
    .optional()
    .or(z.literal("")),
});

export const stageSchema = z.enum([
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
]);

export type CandidateInput = z.infer<typeof candidateSchema>;
