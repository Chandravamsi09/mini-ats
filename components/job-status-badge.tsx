import { Badge } from "@/components/ui/badge";
import type { JobStatus } from "@/lib/generated/prisma";
import { cn } from "@/lib/utils";

const statusLabels: Record<JobStatus, string> = {
  OPEN: "Open",
  PAUSED: "Paused",
  CLOSED: "Closed",
};

const statusStyles: Record<JobStatus, string> = {
  OPEN:
    "border-foreground/25 bg-foreground text-primary-foreground dark:bg-foreground/90",
  PAUSED:
    "border-amber-500/40 bg-amber-500/15 text-amber-900 dark:text-amber-200",
  CLOSED:
    "border-border bg-muted/60 text-muted-foreground",
};

export function JobStatusBadge({ status }: { status: JobStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("shrink-0 border font-medium", statusStyles[status])}
    >
      {statusLabels[status]}
    </Badge>
  );
}
