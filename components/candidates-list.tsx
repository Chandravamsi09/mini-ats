"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StageBadge } from "@/components/stage-badge";
import { EmptyState } from "@/components/empty-state";
import { rowMicroInteractionClass } from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";
import type { Stage } from "@/lib/generated/prisma";

export type CandidateListRow = {
  id: string;
  name: string;
  email: string;
  stage: Stage;
  jobId: string;
  jobTitle: string;
};

const STAGE_OPTIONS: { value: string; label: string }[] = [
  { value: "ALL", label: "All stages" },
  { value: "APPLIED", label: "Applied" },
  { value: "SCREENING", label: "Screening" },
  { value: "INTERVIEW", label: "Interview" },
  { value: "OFFER", label: "Offer" },
  { value: "HIRED", label: "Hired" },
  { value: "REJECTED", label: "Rejected" },
];

function matchesSearch(candidate: CandidateListRow, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    candidate.name.toLowerCase().includes(q) ||
    candidate.email.toLowerCase().includes(q)
  );
}

type CandidatesListProps = {
  candidates: CandidateListRow[];
};

export function CandidatesList({ candidates }: CandidatesListProps) {
  const [stageFilter, setStageFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return candidates.filter((c) => {
      if (stageFilter !== "ALL" && c.stage !== stageFilter) return false;
      if (!matchesSearch(c, searchQuery)) return false;
      return true;
    });
  }, [candidates, stageFilter, searchQuery]);

  const hasActiveFilters =
    stageFilter !== "ALL" || searchQuery.trim().length > 0;

  return (
    <div className="w-full min-w-0 space-y-4">
      <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5">
        <div className="flex w-full min-w-0 flex-col gap-4">
          <div className="min-w-0 space-y-2">
            <Label htmlFor="candidate-search">Search</Label>
            <Input
              id="candidate-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Name or email"
              className="h-10 w-full min-w-0"
              autoComplete="off"
            />
          </div>
          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 space-y-2 sm:max-w-[14rem]">
              <Label htmlFor="candidate-stage-filter">Stage</Label>
              <Select
                value={stageFilter}
                onValueChange={(v) => setStageFilter(v ?? "ALL")}
              >
                <SelectTrigger
                  id="candidate-stage-filter"
                  className="h-10 w-full min-w-0"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STAGE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <p className="text-sm text-muted-foreground">
              Showing {filtered.length} of {candidates.length} candidates
            </p>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={
            hasActiveFilters
              ? "No candidates match your filters"
              : "No candidates yet"
          }
          description={
            hasActiveFilters
              ? "Try a different search term or stage filter."
              : "Add candidates from a job detail page."
          }
        />
      ) : (
        <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm ring-1 ring-foreground/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="border-b border-border/80 bg-muted/40">
                <tr>
                  <th className="px-4 py-3.5 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:px-5">
                    Name
                  </th>
                  <th className="hidden px-4 py-3.5 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:table-cell sm:px-5">
                    Email
                  </th>
                  <th className="px-4 py-3.5 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:px-5">
                    Job
                  </th>
                  <th className="px-4 py-3.5 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:px-5">
                    Stage
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/80">
                {filtered.map((candidate) => (
                  <tr
                    key={candidate.id}
                    className={rowMicroInteractionClass(
                      "hover:bg-muted/30 focus-within:bg-muted/30"
                    )}
                  >
                    <td className="px-4 py-3.5 sm:px-5">
                      <Link
                        href={`/candidates/${candidate.id}`}
                        className="block rounded-sm font-medium tracking-tight transition-colors duration-200 ease-out hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        {candidate.name}
                      </Link>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground sm:hidden">
                        {candidate.email}
                      </p>
                    </td>
                    <td className="hidden px-4 py-3.5 text-muted-foreground sm:table-cell sm:px-5">
                      <span className="block max-w-[14rem] truncate lg:max-w-xs">
                        {candidate.email}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 sm:px-5">
                      <Link
                        href={`/jobs/${candidate.jobId}`}
                        className="block max-w-[12rem] truncate rounded-sm font-medium transition-colors duration-200 ease-out hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:max-w-none"
                      >
                        {candidate.jobTitle}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 sm:px-5">
                      <StageBadge stage={candidate.stage} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
