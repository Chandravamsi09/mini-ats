import { prisma } from "@/lib/db";
import { tagLabelSchema } from "@/lib/validation/tag";

export async function syncJobTags(jobId: string, labels: string[]): Promise<void> {
  const validated: string[] = [];
  for (const label of labels) {
    const parsed = tagLabelSchema.safeParse(label);
    if (parsed.success) validated.push(parsed.data);
  }

  const tags = await Promise.all(
    validated.map((label) =>
      prisma.tag.upsert({
        where: { label },
        create: { label },
        update: {},
      })
    )
  );

  await prisma.job.update({
    where: { id: jobId },
    data: {
      tags: { set: tags.map((t) => ({ id: t.id })) },
    },
  });
}
