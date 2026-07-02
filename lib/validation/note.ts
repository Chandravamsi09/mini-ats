import { z } from "zod";

export const noteSchema = z.object({
  body: z
    .string()
    .min(1, "Note cannot be empty")
    .max(2000, "Note must be at most 2000 characters"),
});

export type NoteInput = z.infer<typeof noteSchema>;
