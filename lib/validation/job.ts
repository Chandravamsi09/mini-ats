import { z } from "zod";

export const jobSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters"),
  department: z
    .string()
    .min(2, "Department must be at least 2 characters")
    .max(80, "Department must be at most 80 characters"),
  location: z
    .string()
    .max(120, "Location must be at most 120 characters")
    .optional()
    .or(z.literal("")),
  description: z
    .string()
    .max(2000, "Description must be at most 2000 characters")
    .optional()
    .or(z.literal("")),
  status: z.enum(["OPEN", "PAUSED", "CLOSED"]),
});

export type JobInput = z.infer<typeof jobSchema>;
