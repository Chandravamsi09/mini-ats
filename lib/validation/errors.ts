import type { ZodError } from "zod";

export function fieldErrorsFromZod(
  error: ZodError
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0]?.toString() ?? "_form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function firstZodError(error: ZodError): string {
  return error.issues[0]?.message ?? "Validation failed";
}
