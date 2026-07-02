import { Badge } from "@/components/ui/badge";
import { formatDisplayDateTime } from "@/lib/format-datetime";
import type { Stage } from "@/lib/generated/prisma";

const stageLabels: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREENING: "Screening",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

type PendingOfferBadgeProps = {
  targetStage: Stage;
  requestedByName: string;
  createdAt: Date | string;
};

export function PendingOfferBadge({
  targetStage,
  requestedByName,
  createdAt,
}: PendingOfferBadgeProps) {
  return (
    <div
      className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-4 shadow-sm ring-1 ring-amber-500/20 sm:px-5"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant="outline"
          className="border-amber-500/50 bg-amber-500/15 font-medium text-amber-900 dark:text-amber-200"
        >
          Pending approval
        </Badge>
        <p className="text-sm font-medium tracking-tight">
          Offer approval pending for {stageLabels[targetStage]}
        </p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Hiring Manager approval required · Requested by {requestedByName} ·{" "}
        {formatDisplayDateTime(createdAt)}
      </p>
    </div>
  );
}
