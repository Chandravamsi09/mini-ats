import Link from "next/link";
import { JobStatusBadge } from "@/components/job-status-badge";
import { EmptyState } from "@/components/empty-state";
import { cardMicroInteractionClass } from "@/lib/card-micro-interaction";
import type { JobStatus } from "@/lib/generated/prisma";

export type OpenRoleRow = {
  id: string;
  title: string;
  status: JobStatus;
  department: string;
  location: string | null;
  candidateCount: number;
  activeCount: number;
};

type OpenRolesSnapshotProps = {
  jobs: OpenRoleRow[];
};

export function OpenRolesSnapshot({ jobs }: OpenRolesSnapshotProps) {
  if (jobs.length === 0) {
    return (
      <EmptyState
        title="No roles to show"
        description="Create a job posting to start building your hiring pipeline."
      />
    );
  }

  return (
    <ul className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      {jobs.map((job) => (
        <li key={job.id} className="min-w-0">
          <Link
            href={`/jobs/${job.id}`}
            className={cardMicroInteractionClass(
              "flex h-full min-w-0 flex-col gap-3 rounded-xl border border-border/80 bg-muted/15 p-4 ring-1 ring-foreground/5 hover:bg-card focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            )}
          >
            <div className="flex min-w-0 items-start justify-between gap-2">
              <JobStatusBadge status={job.status} />
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {job.activeCount} active
              </span>
            </div>
            <div className="min-w-0 space-y-1">
              <p className="line-clamp-2 font-medium leading-snug tracking-tight">
                {job.title}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {job.department}
                {job.location ? ` · ${job.location}` : ""}
              </p>
            </div>
            <p className="mt-auto text-xs text-muted-foreground">
              <span className="font-medium text-foreground">
                {job.candidateCount}
              </span>{" "}
              candidate{job.candidateCount === 1 ? "" : "s"} total
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
