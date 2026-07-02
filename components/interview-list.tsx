import { isPast } from "date-fns";
import { EmptyState } from "@/components/empty-state";
import { formatDisplayInterviewDateTime } from "@/lib/format-datetime";
import { cn } from "@/lib/utils";

type InterviewItem = {
  id: string;
  scheduledAt: Date;
  durationMinutes: number;
  format: string | null;
  notes: string | null;
  interviewer: { name: string } | null;
};

export function InterviewList({ interviews }: { interviews: InterviewItem[] }) {
  if (interviews.length === 0) {
    return (
      <EmptyState
        title="No interviews scheduled"
        description="Schedule an interview using the form below."
      />
    );
  }

  return (
    <ul className="space-y-3">
      {interviews.map((interview) => {
        const when = new Date(interview.scheduledAt);
        const past = isPast(when);
        return (
          <li
            key={interview.id}
            className={cn(
              "rounded-xl border px-4 py-3 shadow-sm ring-1 ring-foreground/5 transition-colors duration-200 ease-out sm:px-5 sm:py-4",
              past
                ? "border-border/80 bg-muted/30 opacity-90"
                : "border-primary/25 bg-primary/5"
            )}
          >
            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="font-medium tracking-tight">
                  {formatDisplayInterviewDateTime(when)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {interview.durationMinutes} min
                  {interview.format ? ` · ${interview.format}` : ""}
                  {interview.interviewer
                    ? ` · ${interview.interviewer.name}`
                    : ""}
                </p>
              </div>
              <span
                className={cn(
                  "w-fit shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  past
                    ? "border-border bg-muted/60 text-muted-foreground"
                    : "border-primary/30 bg-primary/10 text-primary"
                )}
              >
                {past ? "Past" : "Upcoming"}
              </span>
            </div>
            {interview.notes && (
              <p className="mt-3 border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground">
                {interview.notes}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
