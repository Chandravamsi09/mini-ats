import { z } from "zod";

export const interviewSchema = z.object({
  scheduledAt: z.coerce.date({
    error: "Enter a valid date and time",
  }),
  durationMinutes: z.coerce
    .number()
    .int("Duration must be a whole number")
    .min(15, "Duration must be at least 15 minutes")
    .max(480, "Duration must be at most 480 minutes"),
  format: z
    .string()
    .max(80, "Format must be at most 80 characters")
    .optional()
    .or(z.literal("")),
  interviewerId: z
    .string()
    .min(1)
    .optional()
    .or(z.literal("")),
});

export type InterviewInput = z.infer<typeof interviewSchema>;
