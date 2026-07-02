import { prisma } from "@/lib/db";
import type { Stage } from "@/lib/generated/prisma";

export async function recordStageChange(params: {
  candidateId: string;
  fromStage: Stage;
  toStage: Stage;
  changedById: string;
  message?: string | null;
}): Promise<void> {
  if (params.fromStage === params.toStage) return;

  await prisma.stageChangeLog.create({
    data: {
      candidateId: params.candidateId,
      fromStage: params.fromStage,
      toStage: params.toStage,
      changedById: params.changedById,
      message: params.message ?? null,
    },
  });
}
