import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const candidates = await prisma.candidate.findMany({
    orderBy: { createdAt: "desc" },
    include: { job: true },
  });
  return NextResponse.json(candidates);
}

export async function POST(req: NextRequest) {
  // body is untyped — see codebase tour
  const body: any = await req.json();

  const candidate = await prisma.candidate.create({
    data: {
      jobId: body.jobId,
      name: body.name,
      email: body.email,
      stage: body.stage ?? "APPLIED",
      resumeUrl: body.resumeUrl ?? null,
      notes: body.notes ?? null,
    },
  });

  return NextResponse.json(candidate, { status: 201 });
}
