"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  approveOfferRequest,
  rejectOfferRequest,
} from "@/app/approvals/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buttonMicroInteractionClass } from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";

type ApprovalActionsProps = {
  requestId: string;
  canReview: boolean;
};

export function ApprovalActions({
  requestId,
  canReview,
}: ApprovalActionsProps) {
  const router = useRouter();
  const [rejectionReason, setRejectionReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [approving, setApproving] = useState(false);
  const [rejecting, setRejecting] = useState(false);

  if (!canReview) {
    return (
      <div
        className="rounded-xl border border-border/80 bg-muted/30 px-4 py-3 text-sm leading-relaxed text-muted-foreground"
        role="note"
      >
        Another Hiring Manager must review this request.
      </div>
    );
  }

  async function handleApprove() {
    setError(null);
    setApproving(true);
    const result = await approveOfferRequest(requestId);
    if (!result.ok) {
      setError(result.error);
      setApproving(false);
      return;
    }
    setApproving(false);
    router.refresh();
  }

  async function handleReject(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setRejecting(true);
    const result = await rejectOfferRequest(requestId, rejectionReason);
    if (!result.ok) {
      setError(result.error);
      setRejecting(false);
      return;
    }
    setRejectionReason("");
    setRejecting(false);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex w-full min-w-0 flex-wrap gap-3">
        <Button
          type="button"
          onClick={handleApprove}
          disabled={approving || rejecting}
          className={buttonMicroInteractionClass("min-h-10")}
        >
          {approving ? "Approving..." : "Approve"}
        </Button>
      </div>
      <form
        onSubmit={handleReject}
        className={cn(
          "space-y-3 rounded-xl border border-border/80 bg-card/90 p-4 shadow-sm ring-1 ring-foreground/5 sm:p-5"
        )}
      >
        <Label htmlFor={`reject-${requestId}`}>Rejection reason (optional)</Label>
        <Textarea
          id={`reject-${requestId}`}
          value={rejectionReason}
          onChange={(e) => setRejectionReason(e.target.value)}
          rows={3}
          placeholder="Optional comment for the recruiter"
        />
        <Button
          type="submit"
          variant="destructive"
          disabled={approving || rejecting}
          className={buttonMicroInteractionClass("min-h-10")}
        >
          {rejecting ? "Rejecting..." : "Reject"}
        </Button>
      </form>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
