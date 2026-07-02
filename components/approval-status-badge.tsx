import { Badge } from "@/components/ui/badge";
import type { OfferRequestStatus } from "@/lib/generated/prisma";
import { cn } from "@/lib/utils";

const statusLabels: Record<OfferRequestStatus, string> = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

const statusBadgeStyles: Record<OfferRequestStatus, string> = {
  PENDING:
    "border-amber-500/50 bg-amber-500/15 font-medium text-amber-900 dark:text-amber-200",
  APPROVED:
    "border-green-600/50 bg-green-600/15 font-medium text-green-800 dark:text-green-300",
  REJECTED:
    "border-red-500/50 bg-red-500/15 font-medium text-red-800 dark:text-red-300",
};

export function ApprovalStatusBadge({ status }: { status: OfferRequestStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] tracking-wide uppercase",
        statusBadgeStyles[status]
      )}
    >
      {statusLabels[status]}
    </Badge>
  );
}
