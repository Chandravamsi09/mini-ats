"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StageBadge } from "@/components/stage-badge";
import { updateCandidateStage } from "@/app/candidates/actions";
import { isRecruiterRole, requiresOfferApproval } from "@/lib/roles";
import type { Stage, UserRole } from "@/lib/generated/prisma";

const stages: Stage[] = [
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
];

const stageOptionLabels: Record<Stage, string> = {
  APPLIED: "Applied",
  SCREENING: "Screening",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
};

export type PendingOfferRequestInfo = {
  targetStage: Stage;
  requestedByName: string;
};

type StageSelectorProps = {
  candidateId: string;
  stage: Stage;
  userRole: UserRole;
  pendingRequest: PendingOfferRequestInfo | null;
};

function stageOptionLabel(stage: Stage, userRole: UserRole): string {
  const base = stageOptionLabels[stage];
  if (isRecruiterRole(userRole) && requiresOfferApproval(stage)) {
    return `${base} (approval required)`;
  }
  return base;
}

export function StageSelector({
  candidateId,
  stage,
  userRole,
  pendingRequest,
}: StageSelectorProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pendingConfirmStage, setPendingConfirmStage] = useState<Stage | null>(
    null
  );

  async function applyStageChange(targetStage: Stage) {
    setError(null);
    setInfo(null);
    setSaving(true);
    const result = await updateCandidateStage(candidateId, targetStage);
    if (!result.ok) {
      setError(result.error);
      setSaving(false);
      return;
    }

    if (result.pendingApproval) {
      setInfo(
        `Offer approval requested for ${stageOptionLabels[targetStage]}. Pending approval.`
      );
    }

    setSaving(false);
    setPendingConfirmStage(null);
    router.refresh();
  }

  async function onStageChange(value: string | null) {
    if (!value || value === stage) return;
    setError(null);
    setInfo(null);

    const targetStage = value as Stage;

    if (pendingRequest && requiresOfferApproval(targetStage)) {
      setError(
        "An offer approval request is already pending for this candidate."
      );
      return;
    }

    if (isRecruiterRole(userRole) && requiresOfferApproval(targetStage)) {
      setPendingConfirmStage(targetStage);
      return;
    }

    await applyStageChange(targetStage);
  }

  return (
    <div className="space-y-4">
      <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <StageBadge stage={stage} />
          <Label htmlFor="stage" className="sr-only">
            Pipeline stage
          </Label>
          <Select
            value={stage}
            onValueChange={onStageChange}
            disabled={saving || pendingConfirmStage !== null}
          >
            <SelectTrigger
              id="stage"
              className="h-10 w-full min-w-0 sm:w-[min(100%,14rem)]"
            >
              <SelectValue placeholder="Change stage" />
            </SelectTrigger>
            <SelectContent>
              {stages.map((s) => (
                <SelectItem
                  key={s}
                  value={s}
                  disabled={
                    pendingRequest !== null && requiresOfferApproval(s)
                  }
                >
                  {stageOptionLabel(s, userRole)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {saving && (
          <span className="text-sm text-muted-foreground">Saving...</span>
        )}
      </div>

      {pendingConfirmStage && (
        <div
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3"
          role="alertdialog"
          aria-labelledby="offer-confirm-title"
          aria-describedby="offer-confirm-desc"
        >
          <p id="offer-confirm-title" className="text-sm font-medium">
            Request offer approval for {stageOptionLabels[pendingConfirmStage]}?
          </p>
          <p
            id="offer-confirm-desc"
            className="mt-1 text-sm leading-relaxed text-muted-foreground"
          >
            Hiring Manager approval is required. The candidate&apos;s stage will
            not change until approved.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="default"
              className="min-h-10"
              disabled={saving}
              onClick={() => applyStageChange(pendingConfirmStage)}
            >
              Request offer approval
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-10"
              disabled={saving}
              onClick={() => {
                setPendingConfirmStage(null);
                setError(null);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {pendingRequest && (
        <p className="rounded-xl border border-border/80 bg-muted/25 px-3 py-2 text-sm leading-relaxed text-muted-foreground">
          Offer approval is already pending for{" "}
          {stageOptionLabels[pendingRequest.targetStage]}. Earlier stages can
          still be updated; Offer and Hired require waiting for approval.
        </p>
      )}
      {isRecruiterRole(userRole) && !pendingRequest && !pendingConfirmStage && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          Offer and Hired require Hiring Manager approval. Other stages update
          immediately.
        </p>
      )}
      {info && (
        <p className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 text-sm text-primary">
          {info}
        </p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
