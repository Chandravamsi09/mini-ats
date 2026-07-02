"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { scheduleInterview } from "@/app/candidates/actions";
import { cn } from "@/lib/utils";

const NO_INTERVIEWER_VALUE = "__none__";

type InterviewScheduleFormProps = {
  candidateId: string;
  users: { id: string; name: string }[];
};

export function InterviewScheduleForm({
  candidateId,
  users,
}: InterviewScheduleFormProps) {
  const router = useRouter();
  const [scheduledAt, setScheduledAt] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("60");
  const [format, setFormat] = useState("");
  const [interviewerId, setInterviewerId] = useState(NO_INTERVIEWER_VALUE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    const fd = new FormData();
    fd.set("scheduledAt", scheduledAt);
    fd.set("durationMinutes", durationMinutes);
    fd.set("format", format);
    fd.set(
      "interviewerId",
      interviewerId === NO_INTERVIEWER_VALUE ? "" : interviewerId
    );
    const result = await scheduleInterview(candidateId, fd);
    if (!result.ok) {
      setError(result.error);
      setFieldErrors(result.fieldErrors ?? {});
      setSubmitting(false);
      return;
    }
    setScheduledAt("");
    setFormat("");
    setInterviewerId(NO_INTERVIEWER_VALUE);
    setDurationMinutes("60");
    setSubmitting(false);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "space-y-4 rounded-xl border border-border/80 bg-muted/25 p-4 ring-1 ring-foreground/5 sm:p-5"
      )}
    >
      <h3 className="text-sm font-medium tracking-tight">Schedule interview</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="scheduledAt">Date & time</Label>
          <Input
            id="scheduledAt"
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="h-10"
            aria-invalid={!!fieldErrors.scheduledAt}
          />
          {fieldErrors.scheduledAt && (
            <p className="text-sm text-destructive">{fieldErrors.scheduledAt}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="durationMinutes">Duration (minutes)</Label>
          <Input
            id="durationMinutes"
            type="number"
            min={15}
            max={480}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            className="h-10"
            aria-invalid={!!fieldErrors.durationMinutes}
          />
          {fieldErrors.durationMinutes && (
            <p className="text-sm text-destructive">
              {fieldErrors.durationMinutes}
            </p>
          )}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="format">Format (optional)</Label>
          <Input
            id="format"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            placeholder="video call, phone, in person"
            className="h-10"
            aria-invalid={!!fieldErrors.format}
          />
          {fieldErrors.format && (
            <p className="text-sm text-destructive">{fieldErrors.format}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="interviewer">Interviewer (optional)</Label>
          <Select
            value={interviewerId}
            onValueChange={(v) => setInterviewerId(v ?? NO_INTERVIEWER_VALUE)}
          >
            <SelectTrigger id="interviewer" className="h-10 w-full min-w-0">
              <SelectValue placeholder="Select interviewer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NO_INTERVIEWER_VALUE}>No interviewer</SelectItem>
              {users.map((u) => (
                <SelectItem key={u.id} value={u.id}>
                  {u.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {error && !Object.keys(fieldErrors).length && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      <Button type="submit" disabled={submitting} className="min-h-10">
        {submitting ? "Scheduling..." : "Schedule interview"}
      </Button>
    </form>
  );
}
