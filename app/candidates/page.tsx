import { prisma } from "@/lib/db";

// This page works but is intentionally rough — no filters, no empty state,
// no loading state, plain table. It is the "before" the assessment improves.
export default async function CandidatesPage() {
  const candidates = await prisma.candidate.findMany({
    orderBy: { createdAt: "desc" },
    include: { job: true },
  });

  return (
    <div>
      <h1 className="text-2xl font-semibold">Candidates</h1>
      <table className="mt-4 w-full text-left text-sm">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Job</th>
            <th>Stage</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((candidate) => (
            <tr key={candidate.id}>
              <td>{candidate.name}</td>
              <td>{candidate.email}</td>
              <td>{candidate.job.title}</td>
              <td>{candidate.stage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
