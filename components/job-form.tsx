"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TagsInput } from "@/components/tags-input";
import { createJob, updateJob, deleteJob } from "@/app/jobs/actions";

type JobStatus = "OPEN" | "PAUSED" | "CLOSED";

type JobFormProps = {
  mode: "create" | "edit";
  initial?: {
    id: string;
    title: string;
    department: string;
    location: string | null;
    description: string | null;
    status: JobStatus;
    tags: string[];
  };
};

// NOTE: this component currently does three things — the form, the delete
// confirmation modal, and the tips panel. It works, but it has grown.
export function JobForm({ mode, initial }: JobFormProps) {
  const router = useRouter();

  // --- form state ---
  const [title, setTitle] = useState(initial?.title ?? "");
  const [department, setDepartment] = useState(initial?.department ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [status, setStatus] = useState<JobStatus>(initial?.status ?? "OPEN");
  const [tags, setTags] = useState<string[]>(initial?.tags ?? []);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // --- delete modal state ---
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // --- tips panel state ---
  const [tipsOpen, setTipsOpen] = useState(true);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    const fd = new FormData();
    fd.set("title", title);
    fd.set("department", department);
    fd.set("location", location);
    fd.set("description", description);
    fd.set("status", status);
    fd.set("tags", tags.join(", "));
    const result =
      mode === "create"
        ? await createJob(fd)
        : await updateJob(initial!.id, fd);
    // a successful action redirects; we only get here on failure
    if (result && !result.ok) {
      setError(result.error);
      setFieldErrors(result.fieldErrors ?? {});
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    await deleteJob(initial!.id);
  }

  return (
    <div className="grid grid-cols-3 gap-6">
      {/* ---- the form ---- */}
      <div className="col-span-2 space-y-6">
        <h1 className="text-2xl font-semibold">
          {mode === "create" ? "New Job" : "Edit Job"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Senior Frontend Engineer"
              aria-invalid={!!fieldErrors.title}
            />
            {fieldErrors.title && (
              <p className="text-sm text-destructive">{fieldErrors.title}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Input
              id="department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Engineering"
              aria-invalid={!!fieldErrors.department}
            />
            {fieldErrors.department && (
              <p className="text-sm text-destructive">{fieldErrors.department}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Bangalore (or Remote)"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as JobStatus)}
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN">Open</SelectItem>
                <SelectItem value="PAUSED">Paused</SelectItem>
                <SelectItem value="CLOSED">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <TagsInput value={tags} onChange={setTags} />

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
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            {mode === "edit" && (
              <Button
                type="button"
                variant="destructive"
                className="ml-auto"
                onClick={() => setConfirmOpen(true)}
              >
                Delete
              </Button>
            )}
          </div>
        </form>

        {/* ---- inline delete confirmation modal ---- */}
        {confirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <Card className="w-[360px]">
              <CardHeader>
                <CardTitle>Delete this job?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  This permanently deletes the job posting and all of its
                  candidates.
                </p>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setConfirmOpen(false)}
                    disabled={deleting}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDelete}
                    disabled={deleting}
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* ---- unrelated tips panel ---- */}
      <div className="col-span-1">
        {tipsOpen && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Tips</CardTitle>
              <button
                type="button"
                className="text-sm text-muted-foreground"
                onClick={() => setTipsOpen(false)}
              >
                hide
              </button>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong>OPEN</strong> — actively accepting candidates.
              </p>
              <p>
                <strong>PAUSED</strong> — temporarily not reviewing; candidates
                can still be in the pipeline.
              </p>
              <p>
                <strong>CLOSED</strong> — position filled or cancelled. No new
                candidates.
              </p>
              <p>
                Pipeline stages: Applied → Screening → Interview → Offer →
                Hired / Rejected.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
