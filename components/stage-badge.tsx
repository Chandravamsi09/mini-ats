import { Badge } from "@/components/ui/badge";
import type { Stage } from "@/lib/generated/prisma";
import { cn } from "@/lib/utils";

const stageStyles: Record<Stage, string> = {
  APPLIED:
    "border-sky-500/40 bg-sky-500/15 text-sky-800 dark:text-sky-300",
  SCREENING:
    "border-violet-500/40 bg-violet-500/15 text-violet-800 dark:text-violet-300",
  INTERVIEW:
    "border-amber-500/40 bg-amber-500/15 text-amber-900 dark:text-amber-200",
  OFFER:
    "border-orange-500/40 bg-orange-500/15 text-orange-900 dark:text-orange-200",
  HIRED:
    "border-green-600/40 bg-green-600/15 text-green-800 dark:text-green-300",
  REJECTED:
    "border-red-500/40 bg-red-500/15 text-red-800 dark:text-red-300",
};

const stageLabels: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREENING: "Screening",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <Badge
      variant="outline"
      className={cn("shrink-0 border font-medium", stageStyles[stage])}
    >
      {stageLabels[stage]}
    </Badge>
  );
}
