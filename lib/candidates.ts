import type { Stage } from "@/lib/generated/prisma";

/** Active pipeline: not terminal (hired or rejected). */
export function isActiveStage(stage: Stage): boolean {
  return stage !== "HIRED" && stage !== "REJECTED";
}

export function countActiveCandidates(
  candidates: { stage: Stage }[]
): number {
  return candidates.filter((c) => isActiveStage(c.stage)).length;
}
