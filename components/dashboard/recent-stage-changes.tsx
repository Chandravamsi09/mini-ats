import Link from "next/link";
import { StageBadge } from "@/components/stage-badge";
import { rowMicroInteractionClass } from "@/lib/card-micro-interaction";
import { EmptyState } from "@/components/empty-state";
import { formatDisplayDateTime } from "@/lib/format-datetime";
import type { Stage } from "@/lib/generated/prisma";

export type RecentStageChangeRow = {
  id: string;
  candidateId: string;
  candidateName: string;
  fromStage: Stage;
  toStage: Stage;
  changedByName: string;
  createdAt: Date;
};

type RecentStageChangesProps = {
  entries: RecentStageChangeRow[];
};

export function RecentStageChanges({ entries }: RecentStageChangesProps) {
  if (entries.length === 0) {
    return (
      <EmptyState
        title="No stage changes yet"
        description="Pipeline moves will appear here as candidates progress."
      />
    );
  }

  return (
    <ul className="divide-y divide-border/80 overflow-hidden rounded-xl border border-border/80 bg-muted/15">
      {entries.map((entry) => (
        <li key={entry.id}>
          <Link
            href={`/candidates/${entry.candidateId}`}
            className={rowMicroInteractionClass(
              "flex min-w-0 flex-col gap-2 px-4 py-3 hover:bg-card focus-visible:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5"
            )}
          >
            <div className="min-w-0 space-y-1.5">
              <p className="truncate font-medium tracking-tight">
                {entry.candidateName}
              </p>
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                <StageBadge stage={entry.fromStage} />
                <span className="text-xs text-muted-foreground" aria-hidden>
                  →
                </span>
                <StageBadge stage={entry.toStage} />
              </div>
              <p className="text-xs text-muted-foreground">
                {entry.changedByName}
              </p>
            </div>
            <time
              className="shrink-0 text-xs text-muted-foreground"
              dateTime={entry.createdAt.toISOString()}
            >
              {formatDisplayDateTime(entry.createdAt)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
