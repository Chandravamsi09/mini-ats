import { DashboardProgressBar } from "@/components/dashboard/dashboard-progress-bar";
import type { Stage } from "@/lib/generated/prisma";
import { cn } from "@/lib/utils";

const STAGE_ORDER: Stage[] = [
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
];

const stageLabels: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREENING: "Screening",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

const stageBarStyles: Record<Stage, string> = {
  APPLIED: "bg-sky-600/90",
  SCREENING: "bg-violet-600/90",
  INTERVIEW: "bg-amber-600/90",
  OFFER: "bg-orange-600/90",
  HIRED: "bg-green-600/90",
  REJECTED: "bg-red-500/80",
};

type PipelineOverviewProps = {
  countsByStage: Record<Stage, number>;
  totalCandidates: number;
};

export function PipelineOverview({
  countsByStage,
  totalCandidates,
}: PipelineOverviewProps) {
  const maxCount = Math.max(...STAGE_ORDER.map((s) => countsByStage[s]), 1);
  const distributionMax = totalCandidates > 0 ? totalCandidates : 1;

  return (
    <ul className="space-y-3">
      {STAGE_ORDER.map((stage) => {
        const count = countsByStage[stage];
        return (
          <li key={stage} className="min-w-0">
            <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
              <span className="font-medium tracking-tight">
                {stageLabels[stage]}
              </span>
              <span className="shrink-0 tabular-nums text-muted-foreground">
                {count}
              </span>
            </div>
            <DashboardProgressBar
              value={count}
              max={maxCount}
              label={stageLabels[stage]}
              barClassName={cn(stageBarStyles[stage])}
            />
            {totalCandidates > 0 ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {Math.round((count / distributionMax) * 100)}% of pipeline
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
