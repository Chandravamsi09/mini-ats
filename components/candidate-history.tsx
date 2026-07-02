import { StageBadge } from "@/components/stage-badge";
import { EmptyState } from "@/components/empty-state";
import { formatDisplayDateTime } from "@/lib/format-datetime";
import type { Stage } from "@/lib/generated/prisma";

export type StageChangeLogEntry = {
  id: string;
  fromStage: Stage;
  toStage: Stage;
  message: string | null;
  createdAt: Date;
  changedBy: { name: string };
};

const stageLabels: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREENING: "Screening",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

type CandidateHistoryProps = {
  entries: StageChangeLogEntry[];
};

export function CandidateHistory({ entries }: CandidateHistoryProps) {
  if (entries.length === 0) {
    return (
      <EmptyState
        title="No stage changes yet"
        description="Pipeline moves will appear here when the candidate's stage is updated or an offer request is approved."
      />
    );
  }

  return (
    <ul className="space-y-3">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="rounded-xl border border-border/80 bg-muted/15 px-4 py-3 sm:px-5 sm:py-4"
        >
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
              <StageBadge stage={entry.fromStage} />
              <span className="text-muted-foreground" aria-hidden>
                →
              </span>
              <StageBadge stage={entry.toStage} />
            </div>
            <time
              className="text-xs text-muted-foreground sm:ml-auto"
              dateTime={entry.createdAt.toISOString()}
            >
              {formatDisplayDateTime(entry.createdAt)}
            </time>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              {entry.changedBy.name}
            </span>
            {entry.message ? (
              <>
                {" "}
                · {entry.message}
              </>
            ) : (
              <>
                {" "}
                · {stageLabels[entry.fromStage]} → {stageLabels[entry.toStage]}
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
