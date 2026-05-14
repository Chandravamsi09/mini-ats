# Mini ATS

A lightweight applicant-tracking system for managing job openings, candidates, and interview scheduling. You have been given this codebase partly built. Your task is described in your **Core Problem Spec** (handed to you separately).

## Getting started

The environment is already set up for you. To run the app:

```bash
npm run dev
```

Then open the local URL printed in the terminal.

To run the tests:

```bash
npm test
```

## What's here

This app uses Next.js (App Router), TypeScript, Prisma + SQLite, Tailwind
CSS and shadcn/ui. For a guided walkthrough of what is already built, what is
stubbed, and what is intentionally simplified, read
[`docs/codebase-tour.md`](docs/codebase-tour.md).

## Database

The SQLite database (`prisma/dev.db`) is pre-seeded with demo users, jobs,
and candidates. To re-seed it from scratch:

```bash
npx prisma db seed
```
