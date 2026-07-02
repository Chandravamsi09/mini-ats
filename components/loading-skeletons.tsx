import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function PageHeaderSkeleton({ action = true }: { action?: boolean }) {
  return (
    <div
      className="flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      aria-hidden
    >
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-8 w-40 max-w-full sm:w-56" />
        <Skeleton className="h-4 w-full max-w-md" />
      </div>
      {action ? (
        <Skeleton className="h-10 w-full max-w-[8rem] sm:w-28" />
      ) : null}
    </div>
  );
}

export function SectionCardSkeleton({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full min-w-0 rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-6",
        className
      )}
      aria-hidden
    >
      <div className="mb-5 space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-full max-w-sm" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn("h-4 w-full", i === lines - 1 && "max-w-[75%]")}
          />
        ))}
      </div>
    </div>
  );
}

export function JobsListPageSkeleton() {
  return (
    <div
      className="w-full min-w-0 space-y-5 sm:space-y-6"
      aria-busy="true"
      aria-label="Loading jobs"
    >
      <div
        className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5"
        aria-hidden
      >
        <div className="flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:gap-6">
          <div className="min-w-0 flex-1 space-y-2 sm:max-w-[12rem]">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="min-w-0 flex-1 space-y-2 sm:max-w-[14rem]">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
      <ul className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm ring-1 ring-foreground/5 sm:flex-row sm:items-stretch sm:justify-between sm:p-6"
          >
            <div className="min-w-0 flex-1 space-y-3">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-6 w-3/4 max-w-xs" />
              <Skeleton className="h-4 w-1/2 max-w-[12rem]" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            </div>
            <div className="flex shrink-0 gap-4 sm:flex-col sm:items-end sm:border-l sm:border-border/60 sm:pl-6">
              <Skeleton className="h-16 w-24 rounded-xl" />
              <Skeleton className="h-4 w-16" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function JobDetailPageSkeleton() {
  return (
    <div
      className="w-full min-w-0 space-y-6 sm:space-y-8"
      aria-busy="true"
      aria-label="Loading job"
    >
      <PageHeaderSkeleton />
      <SectionCardSkeleton lines={4} />
      <SectionCardSkeleton lines={2} />
      <SectionCardSkeleton lines={5} />
      <SectionCardSkeleton lines={4} />
    </div>
  );
}

export function CandidatesListPageSkeleton() {
  return (
    <div
      className="w-full min-w-0 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm ring-1 ring-foreground/5"
      aria-busy="true"
      aria-label="Loading candidates"
    >
      <div className="border-b border-border/80 bg-muted/40 px-4 py-3.5 sm:px-5" aria-hidden>
        <div className="flex gap-6">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="hidden h-4 w-20 sm:block" />
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-14" />
        </div>
      </div>
      <ul className="divide-y divide-border/80" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <li key={i} className="flex flex-wrap items-center gap-3 px-4 py-3.5 sm:px-5">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="hidden h-4 w-40 sm:block" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CandidateDetailPageSkeleton() {
  return (
    <div
      className="w-full min-w-0 space-y-6 sm:space-y-8"
      aria-busy="true"
      aria-label="Loading candidate"
    >
      <PageHeaderSkeleton />
      <Skeleton
        className="h-20 w-full rounded-2xl"
        aria-hidden
      />
      <SectionCardSkeleton lines={2} />
      <SectionCardSkeleton lines={3} />
      <SectionCardSkeleton lines={3} />
      <SectionCardSkeleton lines={5} />
    </div>
  );
}

export function ApprovalsPageSkeleton() {
  return (
    <div
      className="w-full min-w-0 space-y-5 sm:space-y-6"
      aria-busy="true"
      aria-label="Loading approvals"
    >
      <div
        className="rounded-2xl border border-border/80 bg-card p-3 shadow-sm ring-1 ring-foreground/5 sm:p-4"
        aria-hidden
      >
        <Skeleton className="mb-3 h-3 w-24" />
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-9 w-20 rounded-lg" />
          ))}
        </div>
      </div>
      <ul className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5" aria-hidden>
        {[0, 1].map((i) => (
          <li
            key={i}
            className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm ring-1 ring-foreground/5"
          >
            <div className="flex flex-col gap-3 border-b border-border/80 px-4 py-4 sm:flex-row sm:justify-between sm:px-6 sm:py-5">
              <div className="space-y-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
            <div className="grid gap-3 px-4 py-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
              {[0, 1, 2, 3].map((j) => (
                <Skeleton key={j} className="h-16 w-full rounded-xl" />
              ))}
            </div>
            <div className="space-y-3 border-t border-border/80 px-4 py-4 sm:px-6">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-24 w-full rounded-xl" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
