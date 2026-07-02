import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CandidateResumeSectionProps = {
  resumeUrl: string | null;
};

export function CandidateResumeSection({ resumeUrl }: CandidateResumeSectionProps) {
  return (
    <div className="rounded-xl border border-border/80 bg-muted/20 px-4 py-4 sm:px-5 sm:py-5">
      {resumeUrl ? (
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            External résumé link provided by the candidate or recruiter.
          </p>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "default" }),
              "inline-flex min-h-10 shrink-0 gap-2 transition-colors duration-200 ease-out"
            )}
          >
            View resume
            <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No resume link provided</p>
      )}
    </div>
  );
}
