"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { jobSchema } from "@/lib/validation/job";
import { noteSchema } from "@/lib/validation/note";
import { tagLabelSchema, parseTagLabels } from "@/lib/validation/tag";
import {
  fieldErrorsFromZod,
  firstZodError,
} from "@/lib/validation/errors";
import type { ActionResult } from "@/lib/action-result";
import { syncJobTags } from "@/lib/jobs-tags";
import { getCurrentUser } from "@/lib/session";

function jobFields(formData: FormData) {
  return {
    title: formData.get("title"),
    department: formData.get("department"),
    location: formData.get("location") ?? "",
    description: formData.get("description") ?? "",
    status: formData.get("status"),
  };
}

function tagsFromFormData(formData: FormData): string[] {
  const raw = formData.get("tags");
  if (typeof raw !== "string") return [];
  return parseTagLabels(raw);
}

export async function createJob(formData: FormData): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };

  const parsed = jobSchema.safeParse(jobFields(formData));
  if (!parsed.success) {
    return {
      ok: false,
      error: firstZodError(parsed.error),
      fieldErrors: fieldErrorsFromZod(parsed.error),
    };
  }

  const job = await prisma.job.create({
    data: {
      title: parsed.data.title,
      department: parsed.data.department,
      location: parsed.data.location || null,
      description: parsed.data.description || null,
      status: parsed.data.status,
      postedById: user.id,
    },
  });

  await syncJobTags(job.id, tagsFromFormData(formData));
  revalidatePath("/jobs");
  redirect("/jobs");
}

export async function updateJob(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  const parsed = jobSchema.safeParse(jobFields(formData));
  if (!parsed.success) {
    return {
      ok: false,
      error: firstZodError(parsed.error),
      fieldErrors: fieldErrorsFromZod(parsed.error),
    };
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

  await syncJobTags(id, tagsFromFormData(formData));
  revalidatePath("/jobs");
  revalidatePath(`/jobs/${id}`);
  redirect(`/jobs/${id}`);
}

export async function deleteJob(id: string): Promise<void> {
  await prisma.job.delete({ where: { id } });
  revalidatePath("/jobs");
  redirect("/jobs");
}

export async function addJobNote(
  jobId: string,
  formData: FormData
): Promise<ActionResult> {
  const { user } = await getCurrentUser();
  if (!user) return { ok: false, error: "Not signed in" };

  const parsed = noteSchema.safeParse({ body: formData.get("body") });
  if (!parsed.success) {
    return {
      ok: false,
      error: firstZodError(parsed.error),
      fieldErrors: fieldErrorsFromZod(parsed.error),
    };
  }

  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) return { ok: false, error: "Job not found" };

  await prisma.note.create({
    data: {
      jobId,
      authorId: user.id,
      body: parsed.data.body,
    },
  });

  revalidatePath(`/jobs/${jobId}`);
  return { ok: true };
}

export async function addJobTag(
  jobId: string,
  label: string
): Promise<ActionResult> {
  const parsed = tagLabelSchema.safeParse(label);
  if (!parsed.success) {
    return { ok: false, error: firstZodError(parsed.error) };
  }

  const job = await prisma.job.findUnique({
    where: { id: jobId },
    include: { tags: true },
  });
  if (!job) return { ok: false, error: "Job not found" };

  const tag = await prisma.tag.upsert({
    where: { label: parsed.data },
    create: { label: parsed.data },
    update: {},
  });

  if (!job.tags.some((t) => t.id === tag.id)) {
    await prisma.job.update({
      where: { id: jobId },
      data: { tags: { connect: { id: tag.id } } },
    });
  }

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${jobId}`);
  return { ok: true };
}

export async function removeJobTag(
  jobId: string,
  tagId: string
): Promise<ActionResult> {
  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) return { ok: false, error: "Job not found" };

  await prisma.job.update({
    where: { id: jobId },
    data: { tags: { disconnect: { id: tagId } } },
  });

  revalidatePath("/jobs");
  revalidatePath(`/jobs/${jobId}`);
  return { ok: true };
}
