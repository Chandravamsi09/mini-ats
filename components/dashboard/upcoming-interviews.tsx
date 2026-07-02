import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { rowMicroInteractionClass } from "@/lib/card-micro-interaction";
import { formatDisplayInterviewDateTime } from "@/lib/format-datetime";

export type UpcomingInterviewRow = {
  id: string;
  scheduledAt: Date;
  durationMinutes: number;
  format: string | null;
  candidateId: string;
  candidateName: string;
  jobTitle: string;
  interviewerName: string | null;
};

type UpcomingInterviewsProps = {
  interviews: UpcomingInterviewRow[];
};

export function UpcomingInterviews({ interviews }: UpcomingInterviewsProps) {
  if (interviews.length === 0) {
    return (
      <EmptyState
        title="No upcoming interviews"
        description="Scheduled interviews will appear here when they are in the future."
      />
    );
  }

  return (
    <ul className="divide-y divide-border/80 overflow-hidden rounded-xl border border-border/80 bg-muted/15">
      {interviews.map((interview) => (
        <li key={interview.id}>
          <Link
            href={`/candidates/${interview.candidateId}`}
            className={rowMicroInteractionClass(
              "flex min-w-0 flex-col gap-1.5 px-4 py-3 hover:bg-card focus-visible:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-5 sm:py-3.5"
            )}
          >
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2">
              <p className="truncate font-medium tracking-tight">
                {interview.candidateName}
              </p>
              <time
                className="shrink-0 text-xs text-muted-foreground"
                dateTime={interview.scheduledAt.toISOString()}
              >
                {formatDisplayInterviewDateTime(interview.scheduledAt)}
              </time>
            </div>
            <p className="truncate text-sm text-muted-foreground">
              {interview.jobTitle}
              {interview.format ? ` · ${interview.format}` : ""}
              {interview.interviewerName
                ? ` · ${interview.interviewerName}`
                : ""}
              {` · ${interview.durationMinutes} min`}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
