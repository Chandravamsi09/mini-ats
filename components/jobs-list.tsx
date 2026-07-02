"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JobStatusBadge } from "@/components/job-status-badge";
import { TagList } from "@/components/tag-list";
import { EmptyState } from "@/components/empty-state";
import type { JobStatus } from "@/lib/generated/prisma";
import { cardMicroInteractionClass } from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";

export type JobListRow = {
  id: string;
  title: string;
  department: string;
  location: string | null;
  status: JobStatus;
  tags: string[];
  activeCount: number;
  totalCount: number;
};

type JobsListProps = {
  jobs: JobListRow[];
  allTags: string[];
};

export function JobsList({ jobs, allTags }: JobsListProps) {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [tagFilter, setTagFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      if (statusFilter !== "ALL" && job.status !== statusFilter) return false;
      if (tagFilter !== "ALL" && !job.tags.includes(tagFilter)) return false;
      return true;
    });
  }, [jobs, statusFilter, tagFilter]);

  return (
    <div className="w-full min-w-0 space-y-5 sm:space-y-6">
      <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5">
        <div className="flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-6">
          <div className="min-w-0 flex-1 space-y-2 sm:max-w-[12rem]">
            <Label htmlFor="status-filter">Status</Label>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v ?? "ALL")}
            >
              <SelectTrigger
                id="status-filter"
                className="h-10 w-full min-w-0 sm:max-w-[11rem]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                <SelectItem value="OPEN">Open</SelectItem>
                <SelectItem value="PAUSED">Paused</SelectItem>
                <SelectItem value="CLOSED">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="min-w-0 flex-1 space-y-2 sm:max-w-[14rem]">
            <Label htmlFor="tag-filter">Tag</Label>
            <Select
              value={tagFilter}
              onValueChange={(v) => setTagFilter(v ?? "ALL")}
            >
              <SelectTrigger
                id="tag-filter"
                className="h-10 w-full min-w-0 sm:max-w-[13rem]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All tags</SelectItem>
                {allTags.map((tag) => (
                  <SelectItem key={tag} value={tag}>
                    {tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <p className="w-full text-sm text-muted-foreground sm:w-auto">
          Showing {filtered.length} of {jobs.length} jobs
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No jobs match these filters"
          description="Try clearing the status or tag filter."
        />
      ) : (
        <ul className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5">
          {filtered.map((job) => (
            <li key={job.id}>
              <Link
                href={`/jobs/${job.id}`}
                className={cn(
                  cardMicroInteractionClass(
                    "group flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm ring-1 ring-foreground/5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex-row sm:items-stretch sm:justify-between sm:gap-6 sm:p-6"
                  ),
                  job.status === "CLOSED" && "opacity-80"
                )}
              >
                <div className="min-w-0 flex-1 space-y-3">
                  <JobStatusBadge status={job.status} />
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold tracking-tight transition-colors duration-200 ease-out group-hover:text-foreground/90">
                      {job.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {job.department}
                      {job.location ? ` · ${job.location}` : ""}
                    </p>
                  </div>
                  <TagList labels={job.tags} />
                </div>
                <div
                  className="flex shrink-0 flex-row items-center gap-4 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-border/60 sm:pl-6"
                  aria-label={`${job.activeCount} active candidates of ${job.totalCount} total`}
                >
                  <div className="rounded-xl bg-muted/50 px-4 py-2 text-center sm:min-w-[5.5rem]">
                    <p className="text-2xl font-semibold tabular-nums tracking-tight">
                      {job.activeCount}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">
                      active
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground sm:text-center">
                    <span className="font-medium text-foreground">
                      {job.totalCount}
                    </span>{" "}
                    total
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
