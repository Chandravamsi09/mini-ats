"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type TagsInputProps = {
  id?: string;
  label?: string;
  value: string[];
  onChange: (tags: string[]) => void;
  error?: string;
};

export function TagsInput({
  id = "tags",
  label = "Tags",
  value,
  onChange,
  error,
}: TagsInputProps) {
  const [draft, setDraft] = useState("");

  function addTag() {
    const label = draft.trim();
    if (!label) return;
    const exists = value.some((t) => t.toLowerCase() === label.toLowerCase());
    if (!exists) onChange([...value, label]);
    setDraft("");
  }

  function removeTag(tag: string) {
    onChange(value.filter((t) => t !== tag));
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex gap-2">
        <Input
          id={id}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="e.g. React, remote"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addTag();
            }
          }}
        />
        <Button type="button" variant="outline" onClick={addTag}>
          Add
        </Button>
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1 pr-1">
              {tag}
              <button
                type="button"
                className="ml-1 rounded-full px-1 hover:bg-muted"
                aria-label={`Remove tag ${tag}`}
                onClick={() => removeTag(tag)}
              >
                ×
              </button>
            </Badge>
          ))}
        </div>
      )}
      <input type="hidden" name="tags" value={value.join(", ")} />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
