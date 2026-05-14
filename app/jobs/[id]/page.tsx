import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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
      candidates: {
        orderBy: { createdAt: "asc" },
      },
      notes: {
        orderBy: { createdAt: "desc" },
        include: { author: true },
      },
    },
  });

  if (!job) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge
            variant={
              job.status === "OPEN"
                ? "default"
                : job.status === "PAUSED"
                ? "secondary"
                : "outline"
            }
          >
            {job.status}
          </Badge>
          <h1 className="text-2xl font-semibold">{job.title}</h1>
        </div>
        <Button
          variant="outline"
          render={<Link href={`/jobs/${job.id}/edit`}>Edit</Link>}
        />
      </div>

      <div className="text-sm text-muted-foreground">
        {job.department}
        {job.location ? ` · ${job.location}` : ""} · Posted by{" "}
        {job.postedBy.name}
      </div>

      {job.description && (
        <p className="text-muted-foreground">{job.description}</p>
      )}

      <Separator />

      <div>
        <h2 className="mb-3 text-lg font-medium">
          Candidates ({job.candidates.length})
        </h2>
        {job.candidates.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No candidates yet.{" "}
            <Link href="/candidates" className="underline">
              View all candidates
            </Link>
          </p>
        ) : (
          <ul className="divide-y rounded-md border">
            {job.candidates.map((candidate) => (
              <li
                key={candidate.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <span>{candidate.name}</span>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="secondary">{candidate.stage}</Badge>
                  {candidate.email}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {job.notes.length > 0 && (
        <>
          <Separator />
          <div>
            <h2 className="mb-3 text-lg font-medium">Notes</h2>
            <ul className="space-y-2">
              {job.notes.map((note) => (
                <li key={note.id} className="rounded-md border px-4 py-3">
                  <p className="text-sm">{note.body}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {note.author.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
