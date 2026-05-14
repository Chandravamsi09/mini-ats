import Link from "next/link";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const [jobCount, candidateCount] = await Promise.all([
    prisma.job.count(),
    prisma.candidate.count(),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4">
        <Link href="/jobs">
          <Card>
            <CardHeader>
              <CardTitle>Jobs</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">{jobCount}</CardContent>
          </Card>
        </Link>
        <Link href="/candidates">
          <Card>
            <CardHeader>
              <CardTitle>Candidates</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">
              {candidateCount}
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
