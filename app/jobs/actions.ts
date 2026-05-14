"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { jobSchema } from "@/lib/validation/job";
import { getCurrentUser } from "@/lib/session";

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };

export async function createJob(formData: FormData): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };

  const parsed = jobSchema.safeParse({
    title: formData.get("title"),
    department: formData.get("department"),
    location: formData.get("location") ?? "",
    description: formData.get("description") ?? "",
    status: formData.get("status"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0].message };
  }

  await prisma.job.create({
    data: {
      title: parsed.data.title,
      department: parsed.data.department,
      location: parsed.data.location || null,
      description: parsed.data.description || null,
      status: parsed.data.status,
      postedById: user.id,
    },
  });
  revalidatePath("/jobs");
  redirect("/jobs");
}

export async function updateJob(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const parsed = jobSchema.safeParse({
    title: formData.get("title"),
    department: formData.get("department"),
    location: formData.get("location") ?? "",
    description: formData.get("description") ?? "",
    status: formData.get("status"),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0].message };
  }

  await prisma.job.update({
    where: { id },
    data: {
      title: parsed.data.title,
      department: parsed.data.department,
      location: parsed.data.location || null,
      description: parsed.data.description || null,
      status: parsed.data.status,
    },
  });
  revalidatePath("/jobs");
  revalidatePath(`/jobs/${id}`);
  redirect(`/jobs/${id}`);
}

export async function deleteJob(id: string): Promise<void> {
  await prisma.job.delete({ where: { id } });
  revalidatePath("/jobs");
  redirect("/jobs");
}
