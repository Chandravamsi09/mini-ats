import Link from "next/link";
import {
  Briefcase,
  ClipboardCheck,
  Users,
} from "lucide-react";
import { OpenRolesSnapshot } from "@/components/dashboard/open-roles-snapshot";
import { PipelineOverview } from "@/components/dashboard/pipeline-overview";
import { RecentCandidates } from "@/components/dashboard/recent-candidates";
import { RecentStageChanges } from "@/components/dashboard/recent-stage-changes";
import { UpcomingInterviews } from "@/components/dashboard/upcoming-interviews";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatCard } from "@/components/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { countActiveCandidates } from "@/lib/candidates";
import { prisma } from "@/lib/db";
import type { Stage } from "@/lib/generated/prisma";
import { isHiringManager } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";
import { buttonMicroInteractionClass } from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";

function emptyStageCounts(): Record<Stage, number> {
  return {
    APPLIED: 0,
    SCREENING: 0,
    INTERVIEW: 0,
    OFFER: 0,
    HIRED: 0,
    REJECTED: 0,
  };
}

export default async function DashboardPage() {
  const { user } = await getCurrentUser();
  const hiringManager = user ? isHiringManager(user) : false;

  const [
    jobCount,
    candidateCount,
    pendingApprovalCount,
    stageGroups,
    recentCandidates,
    snapshotJobs,
    upcomingInterviews,
    recentStageChanges,
  ] = await Promise.all([
    prisma.job.count(),
    prisma.candidate.count(),
    hiringManager
      ? prisma.offerRequest.count({ where: { status: "PENDING" } })
      : Promise.resolve(null),
    prisma.candidate.groupBy({
      by: ["stage"],
      _count: { stage: true },
    }),
    prisma.candidate.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        stage: true,
        job: { select: { title: true } },
      },
    }),
    prisma.job.findMany({
      take: 4,
      orderBy: [{ status: "asc" }, { createdAt: "asc" }],
      include: {
        candidates: { select: { stage: true } },
      },
    }),
    prisma.interview.findMany({
      where: { scheduledAt: { gte: new Date() } },
      take: 5,
      orderBy: { scheduledAt: "asc" },
      include: {
        candidate: {
          include: { job: { select: { title: true } } },
        },
        interviewer: { select: { name: true } },
      },
    }),
    prisma.stageChangeLog.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        candidate: { select: { id: true, name: true } },
        changedBy: { select: { name: true } },
      },
    }),
  ]);

  const countsByStage = emptyStageCounts();
  for (const row of stageGroups) {
    countsByStage[row.stage] = row._count.stage;
  }

  const recentRows = recentCandidates.map((c) => ({
    id: c.id,
    name: c.name,
    stage: c.stage,
    jobTitle: c.job.title,
  }));

  const upcomingInterviewRows = upcomingInterviews.map((interview) => ({
    id: interview.id,
    scheduledAt: interview.scheduledAt,
    durationMinutes: interview.durationMinutes,
    format: interview.format,
    candidateId: interview.candidateId,
    candidateName: interview.candidate.name,
    jobTitle: interview.candidate.job.title,
    interviewerName: interview.interviewer?.name ?? null,
  }));

  const recentStageChangeRows = recentStageChanges.map((entry) => ({
    id: entry.id,
    candidateId: entry.candidate.id,
    candidateName: entry.candidate.name,
    fromStage: entry.fromStage,
    toStage: entry.toStage,
    changedByName: entry.changedBy.name,
    createdAt: entry.createdAt,
  }));

  const openRoleRows = snapshotJobs.map((job) => ({
    id: job.id,
    title: job.title,
    status: job.status,
    department: job.department,
    location: job.location,
    candidateCount: job.candidates.length,
    activeCount: countActiveCandidates(job.candidates),
  }));

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title="Dashboard"
        description="Overview of open roles, pipeline activity, and offer approvals."
      />

      <div
        className={cn(
          "grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5",
          hiringManager ? "lg:grid-cols-3" : "lg:grid-cols-2"
        )}
      >
        <StatCard
          href="/jobs"
          label="Jobs"
          value={jobCount}
          hint="View all job postings"
        />
        <StatCard
          href="/candidates"
          label="Candidates"
          value={candidateCount}
          hint="Browse the full pipeline"
        />
        {hiringManager && pendingApprovalCount !== null ? (
          <StatCard
            href="/approvals"
            label="Pending approvals"
            value={pendingApprovalCount}
            hint="Review offer requests"
          />
        ) : null}
      </div>

      <SectionCard
        title="Quick actions"
        description="Jump to the areas you use most."
      >
        <div className="flex w-full min-w-0 flex-wrap gap-2 sm:gap-3">
          <Link
            href="/jobs"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              buttonMicroInteractionClass("min-h-10 gap-2")
            )}
          >
            <Briefcase className="size-4" aria-hidden />
            View Jobs
          </Link>
          <Link
            href="/candidates"
            className={cn(
              buttonVariants({ variant: "outline" }),
              buttonMicroInteractionClass("min-h-10 gap-2")
            )}
          >
            <Users className="size-4" aria-hidden />
            View Candidates
          </Link>
          {hiringManager ? (
            <Link
              href="/approvals"
              className={cn(
                buttonVariants({ variant: "outline" }),
                buttonMicroInteractionClass("min-h-10 gap-2")
              )}
            >
              <ClipboardCheck className="size-4" aria-hidden />
              Review Approvals
              {pendingApprovalCount !== null && pendingApprovalCount > 0 ? (
                <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {pendingApprovalCount}
                </span>
              ) : null}
            </Link>
          ) : null}
        </div>
      </SectionCard>

      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 lg:items-start">
        <SectionCard
          title="Pipeline overview"
          description="Candidates by stage across all jobs."
        >
          <PipelineOverview
            countsByStage={countsByStage}
            totalCandidates={candidateCount}
          />
        </SectionCard>

        <SectionCard
          title="Recent candidates"
          description="Latest additions to the pipeline."
        >
          <RecentCandidates candidates={recentRows} />
        </SectionCard>
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 lg:items-start">
        <SectionCard
          title="Upcoming interviews"
          description="Next five scheduled conversations across the pipeline."
        >
          <UpcomingInterviews interviews={upcomingInterviewRows} />
        </SectionCard>

        <SectionCard
          title="Recent stage changes"
          description="Latest pipeline moves logged across all candidates."
        >
          <RecentStageChanges entries={recentStageChangeRows} />
        </SectionCard>
      </div>

      <SectionCard
        title="Roles snapshot"
        description="Active postings and pipeline volume at a glance."
      >
        <OpenRolesSnapshot jobs={openRoleRows} />
      </SectionCard>
    </div>
  );
}
