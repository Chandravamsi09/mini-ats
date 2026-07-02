"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createCandidate } from "@/app/candidates/actions";
import { cn } from "@/lib/utils";

type JobCandidateFormProps = {
  jobId: string;
};

export function JobCandidateForm({ jobId }: JobCandidateFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    const fd = new FormData();
    fd.set("name", name);
    fd.set("email", email);
    fd.set("resumeUrl", resumeUrl);
    fd.set("notes", notes);
    const result = await createCandidate(jobId, fd);
    if (result && !result.ok) {
      setError(result.error);
      setFieldErrors(result.fieldErrors ?? {});
      setSubmitting(false);
      return;
    }
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "space-y-4 rounded-xl border border-border/80 bg-muted/25 p-4 sm:p-5",
        "ring-1 ring-foreground/5"
      )}
    >
      <h3 className="text-sm font-medium tracking-tight">Add candidate</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="candidate-name">Name</Label>
          <Input
            id="candidate-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10"
            aria-invalid={!!fieldErrors.name}
          />
          {fieldErrors.name && (
            <p className="text-sm text-destructive">{fieldErrors.name}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="candidate-email">Email</Label>
          <Input
            id="candidate-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10"
            aria-invalid={!!fieldErrors.email}
          />
          {fieldErrors.email && (
            <p className="text-sm text-destructive">{fieldErrors.email}</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="candidate-resume">Résumé URL (optional)</Label>
        <Input
          id="candidate-resume"
          value={resumeUrl}
          onChange={(e) => setResumeUrl(e.target.value)}
          placeholder="https://..."
          className="h-10"
          aria-invalid={!!fieldErrors.resumeUrl}
        />
        {fieldErrors.resumeUrl && (
          <p className="text-sm text-destructive">{fieldErrors.resumeUrl}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="candidate-notes">Notes (optional)</Label>
        <Textarea
          id="candidate-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          aria-invalid={!!fieldErrors.notes}
        />
        {fieldErrors.notes && (
          <p className="text-sm text-destructive">{fieldErrors.notes}</p>
        )}
      </div>
      {error && !Object.keys(fieldErrors).length && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      <Button type="submit" disabled={submitting} className="min-h-10">
        {submitting ? "Adding..." : "Add candidate"}
      </Button>
    </form>
  );
}
