import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { candidateSchema } from "@/lib/validation/candidate";
import { firstZodError } from "@/lib/validation/errors";

export async function GET() {
  const candidates = await prisma.candidate.findMany({
    orderBy: { createdAt: "desc" },
    include: { job: true },
  });
  return NextResponse.json(candidates);
}

export async function POST(req: NextRequest) {
  const body: unknown = await req.json();
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const parsed = candidateSchema.safeParse({
    name: record.name,
    email: record.email,
    resumeUrl: record.resumeUrl ?? "",
    notes: record.notes ?? "",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: firstZodError(parsed.error) },
      { status: 400 }
    );
  }

  if (typeof record.jobId !== "string" || !record.jobId) {
    return NextResponse.json({ error: "jobId is required" }, { status: 400 });
  }

  const candidate = await prisma.candidate.create({
    data: {
      jobId: record.jobId,
      name: parsed.data.name,
      email: parsed.data.email,
      stage: "APPLIED",
      resumeUrl: parsed.data.resumeUrl || null,
      notes: parsed.data.notes || null,
    },
  });

  return NextResponse.json(candidate, { status: 201 });
}
