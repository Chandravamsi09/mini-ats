import { prisma } from "@/lib/db";
import {
  parseOfferRequestStatusFilter,
  toPrismaStatusFilter,
} from "@/lib/approval-queue";
import { ApprovalQueue } from "@/components/approval-queue";
import type {
  ApprovalQueueRow,
  ApprovalStatusCounts,
} from "@/components/approval-queue";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { canReviewOfferRequest, isHiringManager } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";

export default async function ApprovalsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { user } = await getCurrentUser();
  const { status: statusParam } = await searchParams;
  const statusFilter = parseOfferRequestStatusFilter(statusParam);

  if (!user) {
    return (
      <div className="w-full min-w-0 space-y-6 sm:space-y-8">
        <PageHeader title="Offer approval requests" />
        <EmptyState
          title="Access denied"
          description="Sign in by selecting a user in the navigation bar."
        />
      </div>
    );
  }

  if (!isHiringManager(user)) {
    return (
      <div className="w-full min-w-0 space-y-6 sm:space-y-8">
        <PageHeader title="Offer approval requests" />
        <EmptyState
          title="Access denied"
          description="Only Hiring Managers can view and act on the approval queue. Switch to a Hiring Manager account using the user menu above."
        />
      </div>
    );
  }

  const prismaStatus = toPrismaStatusFilter(statusFilter);

  const [requests, pendingCount, approvedCount, rejectedCount, totalCount] =
    await Promise.all([
      prisma.offerRequest.findMany({
        where: prismaStatus ? { status: prismaStatus } : undefined,
        orderBy: { createdAt: "desc" },
        include: {
          candidate: { include: { job: true } },
          requestedBy: true,
          reviewedBy: true,
        },
      }),
      prisma.offerRequest.count({ where: { status: "PENDING" } }),
      prisma.offerRequest.count({ where: { status: "APPROVED" } }),
      prisma.offerRequest.count({ where: { status: "REJECTED" } }),
      prisma.offerRequest.count(),
    ]);

  const statusCounts: ApprovalStatusCounts = {
    PENDING: pendingCount,
    APPROVED: approvedCount,
    REJECTED: rejectedCount,
    ALL: totalCount,
  };

  const rows: ApprovalQueueRow[] = requests.map((request) => ({
    id: request.id,
    status: request.status,
    targetStage: request.targetStage,
    createdAt: request.createdAt,
    reviewedAt: request.reviewedAt,
    rejectionReason: request.rejectionReason,
    candidateId: request.candidateId,
    candidateName: request.candidate.name,
    candidateStage: request.candidate.stage,
    jobTitle: request.candidate.job.title,
    requestedById: request.requestedById,
    requestedByName: request.requestedBy.name,
    reviewedByName: request.reviewedBy?.name ?? null,
    canReview: canReviewOfferRequest(user.id, request.requestedById),
  }));

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <div className="mx-auto w-full min-w-0 max-w-3xl lg:max-w-4xl">
        <PageHeader
          title="Offer approval requests"
          description="Review recruiter requests to move candidates to Offer or Hired. Pending items need a decision from a Hiring Manager who did not submit the request."
        />
      </div>
      <ApprovalQueue
        requests={rows}
        statusFilter={statusFilter}
        statusCounts={statusCounts}
      />
    </div>
  );
}
