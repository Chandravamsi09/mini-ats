import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { JobForm } from "@/components/job-form";

export default async function EditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await prisma.job.findUnique({
    where: { id },
    include: { tags: { orderBy: { label: "asc" } } },
  });
  if (!job) notFound();

  return (
    <JobForm
      mode="edit"
      initial={{
        id: job.id,
        title: job.title,
        department: job.department,
        location: job.location,
        description: job.description,
        status: job.status,
        tags: job.tags.map((t) => t.label),
      }}
    />
  );
}
