import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/page-header";
import { CandidatesList } from "@/components/candidates-list";
import { EmptyState } from "@/components/empty-state";

export default async function CandidatesPage() {
  const candidates = await prisma.candidate.findMany({
    orderBy: { createdAt: "desc" },
    include: { job: true },
  });

  const rows = candidates.map((c) => ({
    id: c.id,
    name: c.name,
    email: c.email,
    stage: c.stage,
    jobId: c.job.id,
    jobTitle: c.job.title,
  }));

  return (
    <div className="w-full min-w-0 space-y-6 sm:space-y-8">
      <PageHeader
        title="Candidates"
        description="Pipeline across all roles. Open a profile to update stage, interviews, and notes."
      />

      {rows.length === 0 ? (
        <EmptyState
          title="No candidates yet"
          description="Add candidates from a job detail page."
        />
      ) : (
        <CandidatesList candidates={rows} />
      )}
    </div>
  );
}
