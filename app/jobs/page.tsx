import Link from "next/link";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({
    orderBy: { createdAt: "asc" },
  });

  // NOTE: one query per job — fine for a small demo list, not fine at scale.
  const rows = [];
  for (const job of jobs) {
    const candidates = await prisma.candidate.findMany({
      where: { jobId: job.id },
      select: { stage: true },
    });
    // BUG: counts HIRED candidates as "active" — only REJECTED should be excluded.
    // A candidate who is HIRED is done; they should not count toward the active pipeline.
    const activeCount = candidates.filter((c) => c.stage !== "REJECTED").length;
    rows.push({ job, total: candidates.length, activeCount });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Jobs</h1>
        <Button render={<Link href="/jobs/new">New Job</Link>} />
      </div>

      <div className="grid gap-4">
        {rows.map(({ job, total, activeCount }) => (
          <Link key={job.id} href={`/jobs/${job.id}`}>
            <Card className="transition-colors hover:bg-accent">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-3">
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
                  {job.title}
                </CardTitle>
                <span className="text-sm text-muted-foreground">
                  {activeCount} active / {total} total
                </span>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {job.department}
                {job.location ? ` · ${job.location}` : ""}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
