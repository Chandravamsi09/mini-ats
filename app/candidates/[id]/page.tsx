import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { buttonVariants } from "@/components/ui/button";
import { PendingOfferBadge } from "@/components/pending-offer-badge";
import { StageBadge } from "@/components/stage-badge";
import { CandidateHistory } from "@/components/candidate-history";
import { CandidateResumeSection } from "@/components/candidate-resume-section";
import { StageSelector } from "@/components/stage-selector";
import { InterviewList } from "@/components/interview-list";
import { InterviewScheduleForm } from "@/components/interview-schedule-form";
import { cn } from "@/lib/utils";

export default async function CandidateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [{ user, allUsers }, candidate, pendingOfferRequest] =
    await Promise.all([
      getCurrentUser(),
      prisma.candidate.findUnique({
        where: { id },
        include: {
          job: true,
          interviews: {
            orderBy: { scheduledAt: "asc" },
            include: { interviewer: true },
          },
          stageChangeLogs: {
            orderBy: { createdAt: "desc" },
            include: { changedBy: true },
          },
        },
      }),
      prisma.offerRequest.findFirst({
        where: { candidateId: id, status: "PENDING" },
        orderBy: { createdAt: "desc" },
        include: { requestedBy: true },
      }),
    ]);

  if (!candidate) notFound();

  const userRole = user?.role ?? "RECRUITER";

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title={candidate.name}
        description={candidate.email}
      >
        <div className="flex flex-wrap items-center gap-2">
          <StageBadge stage={candidate.stage} />
          <Link
            href={`/candidates/${candidate.id}/edit`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-10 transition-colors duration-200 ease-out"
            )}
          >
            Edit
          </Link>
        </div>
      </PageHeader>

      {pendingOfferRequest && (
        <PendingOfferBadge
          targetStage={pendingOfferRequest.targetStage}
          requestedByName={pendingOfferRequest.requestedBy.name}
          createdAt={pendingOfferRequest.createdAt}
        />
      )}

      <SectionCard
        title="Pipeline"
        description="Current stage and updates. Offer and Hired may require Hiring Manager approval."
      >
        <StageSelector
          candidateId={candidate.id}
          stage={candidate.stage}
          userRole={userRole}
          pendingRequest={
            pendingOfferRequest
              ? {
                  targetStage: pendingOfferRequest.targetStage,
                  requestedByName: pendingOfferRequest.requestedBy.name,
                }
              : null
          }
        />
      </SectionCard>

      <SectionCard
        title="Resume"
        description="Open the external résumé link before approving an offer request."
      >
        <CandidateResumeSection resumeUrl={candidate.resumeUrl} />
      </SectionCard>

      <SectionCard title="Profile">
        <dl className="grid w-full min-w-0 gap-4 text-sm sm:grid-cols-2">
          <div className="min-w-0 space-y-1 rounded-xl border border-border/60 bg-muted/20 px-4 py-3">
            <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Email
            </dt>
            <dd className="min-w-0">
              <a
                href={`mailto:${candidate.email}`}
                className="break-all font-medium transition-colors duration-200 ease-out hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {candidate.email}
              </a>
            </dd>
          </div>
          <div className="min-w-0 space-y-1 rounded-xl border border-border/60 bg-muted/20 px-4 py-3">
            <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Job
            </dt>
            <dd className="min-w-0">
              <Link
                href={`/jobs/${candidate.job.id}`}
                className="font-medium transition-colors duration-200 ease-out hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {candidate.job.title}
              </Link>
            </dd>
          </div>
        </dl>
      </SectionCard>

      <SectionCard
        title="History"
        description="Chronological log of pipeline stage changes for this candidate."
      >
        <CandidateHistory entries={candidate.stageChangeLogs} />
      </SectionCard>

      <SectionCard title="Notes" description="Candidate notes from intake and edits.">
        {candidate.notes ? (
          <p className="rounded-xl border border-border/80 bg-muted/20 px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap sm:px-5 sm:py-4">
            {candidate.notes}
          </p>
        ) : (
          <p className="text-sm italic text-muted-foreground">No notes yet.</p>
        )}
      </SectionCard>

      <SectionCard
        title="Interviews"
        description="Scheduled conversations and upcoming sessions for this candidate."
      >
        <div className="space-y-6">
          <InterviewList interviews={candidate.interviews} />
          <InterviewScheduleForm
            candidateId={candidate.id}
            users={allUsers}
          />
        </div>
      </SectionCard>
    </div>
  );
}
