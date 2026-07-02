import Link from "next/link";
import { StageBadge } from "@/components/stage-badge";
import { EmptyState } from "@/components/empty-state";
import { rowMicroInteractionClass } from "@/lib/card-micro-interaction";
import type { Stage } from "@/lib/generated/prisma";

export type RecentCandidateRow = {
  id: string;
  name: string;
  stage: Stage;
  jobTitle: string;
};

type RecentCandidatesProps = {
  candidates: RecentCandidateRow[];
};

export function RecentCandidates({ candidates }: RecentCandidatesProps) {
  if (candidates.length === 0) {
    return (
      <EmptyState
        title="No candidates yet"
        description="New applicants will appear here as they are added to jobs."
      />
    );
  }

  return (
    <ul className="divide-y divide-border/80 overflow-hidden rounded-xl border border-border/80 bg-muted/15">
      {candidates.map((candidate) => (
        <li key={candidate.id}>
          <Link
            href={`/candidates/${candidate.id}`}
            className={rowMicroInteractionClass(
              "flex min-w-0 flex-col gap-2 px-4 py-3 hover:border-border/80 hover:bg-card focus-visible:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5"
            )}
          >
            <div className="min-w-0">
              <p className="truncate font-medium tracking-tight">
                {candidate.name}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {candidate.jobTitle}
              </p>
            </div>
            <StageBadge stage={candidate.stage} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
