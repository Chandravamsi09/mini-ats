import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { JobStatusBadge } from "@/components/job-status-badge";
import { StageBadge } from "@/components/stage-badge";
import { JobCandidateForm } from "@/components/job-candidate-form";
import { JobNotesSection } from "@/components/job-notes-section";
import { JobTagsManager } from "@/components/job-tags-manager";
import { EmptyState } from "@/components/empty-state";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await prisma.job.findUnique({
    where: { id },
    include: {
      postedBy: true,
      tags: { orderBy: { label: "asc" } },
      candidates: {
        orderBy: [{ stage: "asc" }, { createdAt: "asc" }],
      },
      notes: {
        orderBy: { createdAt: "asc" },
        include: { author: true },
      },
    },
  });

  if (!job) notFound();

  const metaParts = [
    job.department,
    job.location ?? null,
    `Posted by ${job.postedBy.name}`,
  ].filter(Boolean);

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title={job.title}
        description={metaParts.join(" · ")}
      >
        <div className="flex flex-wrap items-center gap-2">
          <JobStatusBadge status={job.status} />
          <Link
            href={`/jobs/${job.id}/edit`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-10 transition-colors duration-200 ease-out"
            )}
          >
            Edit
          </Link>
        </div>
      </PageHeader>

      <SectionCard title="Description">
        {job.description ? (
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
            {job.description}
          </p>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            No description provided.
          </p>
        )}
      </SectionCard>

      <SectionCard
        title="Tags"
        description="Labels help filter and organize jobs on the list page."
      >
        <JobTagsManager jobId={job.id} tags={job.tags} />
      </SectionCard>

      <SectionCard
        title={`Candidates (${job.candidates.length})`}
        description="Pipeline for this role. Active count excludes hired and rejected candidates."
      >
        {job.candidates.length === 0 ? (
          <EmptyState
            title="No candidates yet"
            description="Add the first candidate to this job below."
          />
        ) : (
          <ul className="mb-6 divide-y divide-border/80 overflow-hidden rounded-xl border border-border/80 bg-muted/20">
            {job.candidates.map((candidate) => (
              <li key={candidate.id}>
                <Link
                  href={`/candidates/${candidate.id}`}
                  className="flex min-w-0 flex-col gap-2 px-4 py-3 transition-colors duration-200 ease-out hover:bg-card focus-visible:bg-card focus-visible:outline-none sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-4"
                >
                  <span className="font-medium tracking-tight">
                    {candidate.name}
                  </span>
                  <span className="flex min-w-0 flex-wrap items-center gap-2 text-sm text-muted-foreground sm:justify-end">
                    <StageBadge stage={candidate.stage} />
                    <span className="truncate">{candidate.email}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <JobCandidateForm jobId={job.id} />
      </SectionCard>

      <SectionCard
        title="Notes"
        description="Internal notes visible to your team on this posting."
      >
        <JobNotesSection jobId={job.id} notes={job.notes} />
      </SectionCard>
    </div>
  );
}
