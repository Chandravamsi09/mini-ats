import Link from "next/link";
import { prisma } from "@/lib/db";
import { countActiveCandidates } from "@/lib/candidates";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { JobsList } from "@/components/jobs-list";
import { EmptyState } from "@/components/empty-state";
import { cn } from "@/lib/utils";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    orderBy: { createdAt: "asc" },
    include: {
      tags: { orderBy: { label: "asc" } },
      candidates: { select: { stage: true } },
    },
  });

  const allTags = await prisma.tag.findMany({
    orderBy: { label: "asc" },
    select: { label: true },
  });

  const rows = jobs.map((job) => ({
    id: job.id,
    title: job.title,
    department: job.department,
    location: job.location,
    status: job.status,
    tags: job.tags.map((t) => t.label),
    activeCount: countActiveCandidates(job.candidates),
    totalCount: job.candidates.length,
  }));

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title="Jobs"
        description="Manage postings, filters, and pipeline volume across roles."
      >
        <Link
          href="/jobs/new"
          className={cn(
            buttonVariants(),
            "min-h-10 transition-colors duration-200 ease-out"
          )}
        >
          New Job
        </Link>
      </PageHeader>

      {rows.length === 0 ? (
        <EmptyState
          title="No jobs yet"
          description="Create your first job posting to start tracking candidates."
        >
          <Link href="/jobs/new" className={cn(buttonVariants(), "min-h-10")}>
            New Job
          </Link>
        </EmptyState>
      ) : (
        <JobsList jobs={rows} allTags={allTags.map((t) => t.label)} />
      )}
    </div>
  );
}
