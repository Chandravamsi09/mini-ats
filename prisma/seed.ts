import { PrismaClient } from "../lib/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // wipe (order matters for FK constraints)
  await prisma.interview.deleteMany();
  await prisma.note.deleteMany();
  await prisma.stageChangeLog.deleteMany();
  await prisma.offerRequest.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.job.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  const tags = await Promise.all(
    [
      "React",
      "TypeScript",
      "remote",
      "senior",
      "junior",
      "design",
      "payments",
      "kubernetes",
      "analytics",
      "writing",
    ].map((label) => prisma.tag.create({ data: { label } }))
  );
  const tag = Object.fromEntries(tags.map((t) => [t.label, t]));

  const users = await Promise.all(
    [
      {
        name: "Aarav Sharma",
        email: "aarav@ktree.test",
        role: "HIRING_MANAGER" as const,
      },
      {
        name: "Priya Patel",
        email: "priya@ktree.test",
        role: "HIRING_MANAGER" as const,
      },
      {
        name: "Rahul Verma",
        email: "rahul@ktree.test",
        role: "RECRUITER" as const,
      },
      {
        name: "Sneha Reddy",
        email: "sneha@ktree.test",
        role: "RECRUITER" as const,
      },
      {
        name: "Vikram Singh",
        email: "vikram@ktree.test",
        role: "RECRUITER" as const,
      },
    ].map((u) => prisma.user.create({ data: u }))
  );

  // 8 jobs across departments and statuses.
  // Note: CLOSED jobs have HIRED candidates — these exercise the latent bug
  // (active-candidate count incorrectly includes HIRED candidates).
  const jobs = await Promise.all([
    prisma.job.create({
      data: {
        title: "Senior Frontend Engineer",
        department: "Engineering",
        location: "Bangalore",
        description: "Build customer-facing React applications.",
        status: "OPEN",
        postedById: users[0].id,
        tags: {
          connect: [{ id: tag.React.id }, { id: tag.TypeScript.id }, { id: tag.senior.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "Product Designer",
        department: "Design",
        location: "Remote",
        description: "Own end-to-end design for the core product.",
        status: "OPEN",
        postedById: users[1].id,
        tags: {
          connect: [{ id: tag.design.id }, { id: tag.remote.id }, { id: tag.senior.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "Backend Engineer — Payments",
        department: "Engineering",
        location: "Bangalore",
        description: null,
        status: "PAUSED",
        postedById: users[0].id,
        tags: {
          connect: [{ id: tag.payments.id }, { id: tag.senior.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "Product Manager",
        department: "Product",
        location: "Hyderabad",
        description: "Drive the roadmap for our B2B platform.",
        status: "OPEN",
        postedById: users[2].id,
        tags: {
          connect: [{ id: tag.remote.id }, { id: tag.senior.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "Growth Marketer",
        department: "Marketing",
        location: "Remote",
        description: "Lead top-of-funnel acquisition experiments.",
        status: "OPEN",
        postedById: users[1].id,
        tags: {
          connect: [{ id: tag.remote.id }, { id: tag.junior.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "DevOps Engineer",
        department: "Engineering",
        location: "Bangalore",
        description: null,
        status: "CLOSED",
        postedById: users[0].id,
        tags: {
          connect: [{ id: tag.kubernetes.id }, { id: tag.senior.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "Data Analyst",
        department: "Product",
        location: "Remote",
        description: "Build dashboards and surface insights.",
        status: "CLOSED",
        postedById: users[2].id,
        tags: {
          connect: [{ id: tag.analytics.id }, { id: tag.remote.id }],
        },
      },
    }),
    prisma.job.create({
      data: {
        title: "Technical Writer",
        department: "Engineering",
        location: "Remote",
        description: "Document APIs and write developer guides.",
        status: "OPEN",
        postedById: users[3].id,
        tags: {
          connect: [{ id: tag.writing.id }, { id: tag.remote.id }],
        },
      },
    }),
  ]);

  const [
    frontendJob,
    designerJob,
    backendJob,
    pmJob,
    marketerJob,
    devopsJob,
    dataJob,
    // techWriterJob has no candidates — exercises the empty state
  ] = jobs;

  // ~20 candidates spread across jobs with a realistic stage spread.
  // HIRED candidates on CLOSED jobs are the latent-bug trigger: the list page
  // counts them as "active" (not REJECTED) even though they are done.
  const candidateRows: {
    jobId: string;
    name: string;
    email: string;
    stage: "APPLIED" | "SCREENING" | "INTERVIEW" | "OFFER" | "HIRED" | "REJECTED";
    resumeUrl: string | null;
  }[] = [
    // Senior Frontend Engineer (OPEN) — 5 candidates
    { jobId: frontendJob.id, name: "Arjun Mehta", email: "arjun@example.com", stage: "APPLIED", resumeUrl: null },
    { jobId: frontendJob.id, name: "Divya Nair", email: "divya@example.com", stage: "SCREENING", resumeUrl: "https://cdn.example.com/resumes/divya.pdf" },
    { jobId: frontendJob.id, name: "Kabir Joshi", email: "kabir@example.com", stage: "INTERVIEW", resumeUrl: "https://cdn.example.com/resumes/kabir.pdf" },
    { jobId: frontendJob.id, name: "Meera Iyer", email: "meera@example.com", stage: "OFFER", resumeUrl: "https://cdn.example.com/resumes/meera.pdf" },
    { jobId: frontendJob.id, name: "Rohit Das", email: "rohit@example.com", stage: "REJECTED", resumeUrl: null },

    // Product Designer (OPEN) — 4 candidates
    { jobId: designerJob.id, name: "Ananya Bose", email: "ananya@example.com", stage: "APPLIED", resumeUrl: null },
    { jobId: designerJob.id, name: "Farhan Qureshi", email: "farhan@example.com", stage: "SCREENING", resumeUrl: "https://cdn.example.com/resumes/farhan.pdf" },
    { jobId: designerJob.id, name: "Ishita Rao", email: "ishita@example.com", stage: "INTERVIEW", resumeUrl: "https://cdn.example.com/resumes/ishita.pdf" },
    { jobId: designerJob.id, name: "Lakshmi Pillai", email: "lakshmi@example.com", stage: "REJECTED", resumeUrl: null },

    // Backend Engineer — Payments (PAUSED) — 3 candidates
    { jobId: backendJob.id, name: "Nikhil Gupta", email: "nikhil@example.com", stage: "APPLIED", resumeUrl: null },
    { jobId: backendJob.id, name: "Pooja Kulkarni", email: "pooja@example.com", stage: "SCREENING", resumeUrl: "https://cdn.example.com/resumes/pooja.pdf" },
    { jobId: backendJob.id, name: "Sanjay Tiwari", email: "sanjay@example.com", stage: "REJECTED", resumeUrl: null },

    // Product Manager (OPEN) — 2 candidates
    { jobId: pmJob.id, name: "Tara Khanna", email: "tara@example.com", stage: "APPLIED", resumeUrl: null },
    { jobId: pmJob.id, name: "Uday Menon", email: "uday@example.com", stage: "SCREENING", resumeUrl: "https://cdn.example.com/resumes/uday.pdf" },

    // Growth Marketer (OPEN) — 1 candidate
    { jobId: marketerJob.id, name: "Vandana Choudhary", email: "vandana@example.com", stage: "APPLIED", resumeUrl: null },

    // DevOps Engineer (CLOSED) — 3 candidates, 2 HIRED
    // These HIRED candidates on a CLOSED job are the latent-bug trigger.
    { jobId: devopsJob.id, name: "Waqar Hussain", email: "waqar@example.com", stage: "HIRED", resumeUrl: "https://cdn.example.com/resumes/waqar.pdf" },
    { jobId: devopsJob.id, name: "Yamini Reddy", email: "yamini@example.com", stage: "HIRED", resumeUrl: "https://cdn.example.com/resumes/yamini.pdf" },
    { jobId: devopsJob.id, name: "Zara Sheikh", email: "zara@example.com", stage: "REJECTED", resumeUrl: null },

    // Data Analyst (CLOSED) — 2 candidates, 2 HIRED
    { jobId: dataJob.id, name: "Aditya Roy", email: "aditya@example.com", stage: "HIRED", resumeUrl: "https://cdn.example.com/resumes/aditya.pdf" },
    { jobId: dataJob.id, name: "Bhavna Saxena", email: "bhavna@example.com", stage: "HIRED", resumeUrl: "https://cdn.example.com/resumes/bhavna.pdf" },
  ];

  const createdCandidates = [];
  for (const data of candidateRows) {
    createdCandidates.push(await prisma.candidate.create({ data }));
  }

  // 8 interviews on a handful of candidates
  const interviews = [
    {
      candidateId: createdCandidates[2].id, // Kabir — INTERVIEW stage
      scheduledAt: new Date("2026-05-20T10:00:00Z"),
      durationMinutes: 60,
      interviewerId: users[0].id,
      format: "video call",
      notes: "Technical round — DSA + system design.",
    },
    {
      candidateId: createdCandidates[3].id, // Meera — OFFER stage
      scheduledAt: new Date("2026-05-15T14:00:00Z"),
      durationMinutes: 45,
      interviewerId: users[1].id,
      format: "video call",
      notes: "Final culture fit round.",
    },
    {
      candidateId: createdCandidates[7].id, // Ishita — INTERVIEW stage
      scheduledAt: new Date("2026-05-22T11:00:00Z"),
      durationMinutes: 90,
      interviewerId: users[1].id,
      format: "in person",
      notes: "Portfolio review + design challenge.",
    },
    {
      candidateId: createdCandidates[10].id, // Pooja — SCREENING stage
      scheduledAt: new Date("2026-05-18T09:00:00Z"),
      durationMinutes: 30,
      interviewerId: users[0].id,
      format: "phone",
      notes: null,
    },
    {
      candidateId: createdCandidates[13].id, // Uday — SCREENING stage
      scheduledAt: new Date("2026-05-19T15:00:00Z"),
      durationMinutes: 30,
      interviewerId: users[2].id,
      format: "video call",
      notes: "Intro call with hiring manager.",
    },
    {
      candidateId: createdCandidates[15].id, // Waqar — HIRED (past interview)
      scheduledAt: new Date("2026-04-10T10:00:00Z"),
      durationMinutes: 60,
      interviewerId: users[0].id,
      format: "in person",
      notes: "Technical final round.",
    },
    {
      candidateId: createdCandidates[16].id, // Yamini — HIRED (past interview)
      scheduledAt: new Date("2026-04-10T13:00:00Z"),
      durationMinutes: 60,
      interviewerId: users[3].id,
      format: "in person",
      notes: "Technical final round.",
    },
    {
      candidateId: createdCandidates[18].id, // Aditya — HIRED (past interview)
      scheduledAt: new Date("2026-03-22T11:00:00Z"),
      durationMinutes: 60,
      interviewerId: users[2].id,
      format: "video call",
      notes: "Final round — case study.",
    },
  ];

  for (const data of interviews) {
    await prisma.interview.create({ data });
  }

  // 5 notes on a couple of jobs
  const notes = [
    {
      jobId: frontendJob.id,
      authorId: users[0].id,
      body: "Prioritise React + TypeScript depth in screening.",
    },
    {
      jobId: frontendJob.id,
      authorId: users[1].id,
      body: "Meera's take-home was strong — move to offer ASAP.",
    },
    {
      jobId: designerJob.id,
      authorId: users[1].id,
      body: "Must have experience with Figma component libraries.",
    },
    {
      jobId: pmJob.id,
      authorId: users[2].id,
      body: "Looking for B2B SaaS background ideally.",
    },
    {
      jobId: devopsJob.id,
      authorId: users[0].id,
      body: "Both hires onboarded — this role is now closed.",
    },
  ];

  for (const data of notes) {
    await prisma.note.create({ data });
  }

  console.log(
    `Seeded: ${users.length} users, ${tags.length} tags, ${jobs.length} jobs, ${createdCandidates.length} candidates, ${interviews.length} interviews, ${notes.length} notes.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
