"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { formatDisplayDateTime } from "@/lib/format-datetime";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/empty-state";
import { addJobNote } from "@/app/jobs/actions";

type NoteItem = {
  id: string;
  body: string;
  createdAt: Date;
  author: { name: string };
};

type JobNotesSectionProps = {
  jobId: string;
  notes: NoteItem[];
};

export function JobNotesSection({ jobId, notes }: JobNotesSectionProps) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    const fd = new FormData();
    fd.set("body", body);
    const result = await addJobNote(jobId, fd);
    if (!result.ok) {
      setError(result.error);
      setFieldErrors(result.fieldErrors ?? {});
      setSubmitting(false);
      return;
    }
    setBody("");
    setSubmitting(false);
    router.refresh();
  }

  return (
    <div className="space-y-5">
      {notes.length === 0 ? (
        <EmptyState
          title="No notes yet"
          description="Add internal notes for your team on this job posting."
        />
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li
              key={note.id}
              className="rounded-xl border border-border/80 bg-muted/20 px-4 py-3 ring-1 ring-foreground/5 sm:px-5 sm:py-4"
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {note.body}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {note.author.name} ·{" "}
                {formatDisplayDateTime(note.createdAt)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-3 border-t border-border/80 pt-5"
      >
        <Label htmlFor="note-body">Add a note</Label>
        <Textarea
          id="note-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          placeholder="Internal observations for the team..."
          aria-invalid={!!fieldErrors.body}
        />
        {fieldErrors.body && (
          <p className="text-sm text-destructive">{fieldErrors.body}</p>
        )}
        {error && !fieldErrors.body && (
          <p className="text-sm text-destructive">{error}</p>
        )}
        <Button type="submit" disabled={submitting} className="min-h-10">
          {submitting ? "Saving..." : "Add note"}
        </Button>
      </form>
    </div>
  );
}
