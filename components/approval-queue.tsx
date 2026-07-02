import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ApprovalActions } from "@/components/approval-actions";
import { ApprovalStatusBadge } from "@/components/approval-status-badge";
import { EmptyState } from "@/components/empty-state";
import { StageBadge } from "@/components/stage-badge";
import { formatDisplayDateTime } from "@/lib/format-datetime";
import type { OfferRequestStatusFilter } from "@/lib/approval-queue";
import type { OfferRequestStatus, Stage } from "@/lib/generated/prisma";
import {
  buttonMicroInteractionClass,
  cardMicroInteractionClass,
  rowMicroInteractionClass,
} from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";

export type ApprovalQueueRow = {
  id: string;
  status: OfferRequestStatus;
  targetStage: Stage;
  createdAt: Date;
  reviewedAt: Date | null;
  rejectionReason: string | null;
  candidateId: string;
  candidateName: string;
  candidateStage: Stage;
  jobTitle: string;
  requestedById: string;
  requestedByName: string;
  reviewedByName: string | null;
  canReview: boolean;
};

const statusFilterOptions: {
  value: OfferRequestStatusFilter;
  label: string;
}[] = [
  { value: "PENDING", label: "Pending" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
  { value: "ALL", label: "All" },
];

const targetStageLabels: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREENING: "Screening",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

export type ApprovalStatusCounts = {
  PENDING: number;
  APPROVED: number;
  REJECTED: number;
  ALL: number;
};

type ApprovalQueueProps = {
  requests: ApprovalQueueRow[];
  statusFilter: OfferRequestStatusFilter;
  statusCounts: ApprovalStatusCounts;
};

function MetadataItem({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-1 rounded-xl border border-border/60 bg-background/80 px-3 py-2.5 shadow-sm ring-1 ring-foreground/[0.03]">
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <div className="mt-0.5 min-w-0 text-sm">{children}</div>
    </div>
  );
}

export function ApprovalQueue({
  requests,
  statusFilter,
  statusCounts,
}: ApprovalQueueProps) {
  const emptyTitle =
    statusFilter === "PENDING"
      ? "No pending offer requests"
      : statusFilter === "ALL"
        ? "No offer approval requests yet"
        : `No ${statusFilter.toLowerCase()} offer approval requests`;

  const emptyDescription =
    statusFilter === "PENDING"
      ? "When a recruiter requests Offer or Hired, it will appear here for your review."
      : "Try another status filter or check back when a recruiter submits a request.";

  return (
    <div className="mx-auto w-full min-w-0 max-w-3xl space-y-6 lg:max-w-4xl lg:space-y-8">
      <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5">
        <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Filter by status
        </p>
        <div className="flex w-full min-w-0 flex-wrap gap-2">
          {statusFilterOptions.map((option) => (
            <Link
              key={option.value}
              href={
                option.value === "PENDING"
                  ? "/approvals"
                  : `/approvals?status=${option.value}`
              }
              aria-current={statusFilter === option.value ? "page" : undefined}
              className={cn(
                buttonMicroInteractionClass(
                  "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                ),
                statusFilter === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/80 bg-background text-muted-foreground hover:border-border hover:bg-muted/40 hover:text-foreground"
              )}
            >
              {option.label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-xs tabular-nums",
                  statusFilter === option.value
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {statusCounts[option.value]}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Showing {requests.length} request{requests.length === 1 ? "" : "s"}
          {statusFilter === "ALL"
            ? ` of ${statusCounts.ALL} total`
            : ` · ${statusFilter.charAt(0) + statusFilter.slice(1).toLowerCase()} filter`}
        </p>
      </div>

      {requests.length === 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <ul className="flex w-full min-w-0 flex-col gap-5 sm:gap-6">
          {requests.map((request) => {
            const isPending = request.status === "PENDING";
            const isHistory =
              request.status === "APPROVED" || request.status === "REJECTED";

            return (
              <li key={request.id} className="min-w-0">
                <article
                  className={cn(
                    cardMicroInteractionClass(
                      "overflow-hidden rounded-2xl border bg-card shadow-sm ring-1 ring-foreground/5"
                    ),
                    isPending &&
                      "border-amber-500/35 shadow-md ring-amber-500/15",
                    isHistory &&
                      "border-border/70 bg-muted/10 shadow-sm ring-foreground/[0.04]"
                  )}
                >
                  <header
                    className={cn(
                      "flex min-w-0 flex-col gap-4 border-b border-border/80 px-4 py-5 sm:px-6 sm:py-6",
                      isPending && "bg-gradient-to-b from-amber-500/[0.06] to-transparent",
                      isHistory && "bg-muted/20"
                    )}
                  >
                    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <div className="min-w-0 space-y-2">
                        {isPending ? (
                          <p className="text-[11px] font-semibold tracking-wide text-amber-800/90 uppercase dark:text-amber-200/90">
                            Decision required
                          </p>
                        ) : (
                          <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {request.status === "APPROVED"
                              ? "Approved request"
                              : "Rejected request"}
                          </p>
                        )}
                        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                          <Link
                            href={`/candidates/${request.candidateId}`}
                            className={rowMicroInteractionClass(
                              "inline-block max-w-full rounded-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                            )}
                          >
                            {request.candidateName}
                          </Link>
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {request.jobTitle}
                        </p>
                      </div>
                      <ApprovalStatusBadge status={request.status} />
                    </div>
                    <Link
                      href={`/candidates/${request.candidateId}`}
                      className={rowMicroInteractionClass(
                        "inline-flex min-h-10 w-fit max-w-full items-center gap-1.5 rounded-lg border border-border/80 bg-background px-3 py-2 text-sm font-medium text-foreground shadow-sm ring-1 ring-foreground/5 transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      )}
                    >
                      Review profile & resume
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </Link>
                  </header>

                  <div
                    className={cn(
                      "space-y-5 px-4 py-5 text-sm sm:px-6 sm:py-6",
                      isHistory && "opacity-95"
                    )}
                  >
                    <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                      <MetadataItem label="Current stage">
                        <StageBadge stage={request.candidateStage} />
                      </MetadataItem>
                      <MetadataItem label="Target stage">
                        <span className="font-medium tracking-tight">
                          {targetStageLabels[request.targetStage]}
                        </span>
                      </MetadataItem>
                      <MetadataItem label="Requested by">
                        <span className="font-medium">
                          {request.requestedByName}
                        </span>
                      </MetadataItem>
                      <MetadataItem label="Requested at">
                        <span className="text-muted-foreground">
                          {formatDisplayDateTime(request.createdAt)}
                        </span>
                      </MetadataItem>
                      {request.reviewedByName && request.reviewedAt ? (
                        <>
                          <MetadataItem label="Reviewed by">
                            <span className="font-medium">
                              {request.reviewedByName}
                            </span>
                          </MetadataItem>
                          <MetadataItem label="Reviewed at">
                            <span className="text-muted-foreground">
                              {formatDisplayDateTime(request.reviewedAt)}
                            </span>
                          </MetadataItem>
                        </>
                      ) : null}
                    </div>

                    {request.status === "REJECTED" && request.rejectionReason ? (
                      <p className="rounded-xl border border-red-500/25 bg-red-500/[0.06] px-4 py-3 text-sm leading-relaxed">
                        <span className="font-medium text-foreground">
                          Rejection reason:{" "}
                        </span>
                        <span className="text-muted-foreground">
                          {request.rejectionReason}
                        </span>
                      </p>
                    ) : null}

                    {isPending ? (
                      <div className="rounded-2xl border border-border/80 bg-muted/20 p-4 shadow-inner ring-1 ring-foreground/5 sm:p-5">
                        <p className="mb-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          Your decision
                        </p>
                        <ApprovalActions
                          requestId={request.id}
                          canReview={request.canReview}
                        />
                      </div>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
