"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { updateCandidate } from "@/app/candidates/actions";

type CandidateFormProps = {
  candidate: {
    id: string;
    name: string;
    email: string;
    resumeUrl: string | null;
    notes: string | null;
  };
};

export function CandidateForm({ candidate }: CandidateFormProps) {
  const router = useRouter();
  const [name, setName] = useState(candidate.name);
  const [email, setEmail] = useState(candidate.email);
  const [resumeUrl, setResumeUrl] = useState(candidate.resumeUrl ?? "");
  const [notes, setNotes] = useState(candidate.notes ?? "");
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
    const result = await updateCandidate(candidate.id, fd);
    if (result && !result.ok) {
      setError(result.error);
      setFieldErrors(result.fieldErrors ?? {});
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-2xl font-semibold">Edit candidate</h1>
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!fieldErrors.name}
        />
        {fieldErrors.name && (
          <p className="text-sm text-destructive">{fieldErrors.name}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!fieldErrors.email}
        />
        {fieldErrors.email && (
          <p className="text-sm text-destructive">{fieldErrors.email}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="resumeUrl">Résumé URL</Label>
        <Input
          id="resumeUrl"
          value={resumeUrl}
          onChange={(e) => setResumeUrl(e.target.value)}
          placeholder="https://..."
          aria-invalid={!!fieldErrors.resumeUrl}
        />
        {fieldErrors.resumeUrl && (
          <p className="text-sm text-destructive">{fieldErrors.resumeUrl}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          aria-invalid={!!fieldErrors.notes}
        />
        {fieldErrors.notes && (
          <p className="text-sm text-destructive">{fieldErrors.notes}</p>
        )}
      </div>
      {error && !Object.keys(fieldErrors).length && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      <div className="flex gap-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push(`/candidates/${candidate.id}`)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
