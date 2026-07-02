export type ActionResult =
  | { ok: true; pendingApproval?: boolean }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };
