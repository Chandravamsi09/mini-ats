import { revalidatePath } from "next/cache";

/** Revalidate paths affected by offer-request or stage changes. */
export function revalidateOfferApprovalPaths(
  candidateId: string,
  jobId?: string
): void {
  revalidatePath("/candidates");
  revalidatePath(`/candidates/${candidateId}`);
  revalidatePath("/approvals");
  revalidatePath("/jobs");
  if (jobId) {
    revalidatePath(`/jobs/${jobId}`);
  }
}
