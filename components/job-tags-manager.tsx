"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/empty-state";
import { addJobTag, removeJobTag } from "@/app/jobs/actions";

type TagItem = { id: string; label: string };

type JobTagsManagerProps = {
  jobId: string;
  tags: TagItem[];
};

export function JobTagsManager({ jobId, tags }: JobTagsManagerProps) {
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await addJobTag(jobId, draft);
    if (!result.ok) {
      setError(result.error);
      setSubmitting(false);
      return;
    }
    setDraft("");
    setSubmitting(false);
    router.refresh();
  }

  async function handleRemove(tagId: string) {
    setError(null);
    const result = await removeJobTag(jobId, tagId);
    if (!result.ok) setError(result.error);
    else router.refresh();
  }

  return (
    <div className="space-y-4">
      {tags.length === 0 ? (
        <EmptyState
          title="No tags"
          description="Add labels like React, remote, or senior to organize this job."
        />
      ) : (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge
              key={tag.id}
              variant="outline"
              className="gap-1 rounded-full border-border/80 bg-muted/40 pr-1.5 pl-2.5 py-1 text-xs font-normal"
            >
              {tag.label}
              <button
                type="button"
                className="ml-0.5 rounded-full px-1.5 py-0.5 text-muted-foreground transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground"
                aria-label={`Remove tag ${tag.label}`}
                onClick={() => handleRemove(tag.id)}
              >
                ×
              </button>
            </Badge>
          ))}
        </div>
      )}
      <form
        onSubmit={handleAdd}
        className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="min-w-0 flex-1 space-y-2">
          <Label htmlFor="new-tag">Add a tag</Label>
          <Input
            id="new-tag"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="e.g. React, remote, senior"
            className="h-10"
          />
        </div>
        <Button
          type="submit"
          disabled={submitting}
          className="min-h-10 w-full shrink-0 sm:w-auto"
        >
          {submitting ? "Adding..." : "Add tag"}
        </Button>
      </form>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
