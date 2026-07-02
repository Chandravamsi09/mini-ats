"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { UserRole } from "@/lib/generated/prisma";

type Props = {
  users: { id: string; name: string; role: UserRole }[];
  currentUserId: string | null;
};

function roleLabel(role: UserRole): string {
  return role === "HIRING_MANAGER" ? "Hiring Manager" : "Recruiter";
}

function userDisplayLabel(name: string, role: UserRole): string {
  return `${name} · ${roleLabel(role)}`;
}

export function UserSwitcher({ users, currentUserId }: Props) {
  const router = useRouter();
  const selectedUser = users.find((u) => u.id === currentUserId);

  async function switchTo(userId: string | null) {
    if (!userId) return;
    await fetch("/api/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    router.refresh();
  }

  return (
    <Select value={currentUserId ?? undefined} onValueChange={switchTo}>
      <SelectTrigger
        className="h-10 w-full min-w-0 max-w-full rounded-xl border-border/80 bg-background text-left shadow-sm transition-colors duration-200 ease-out hover:bg-muted/40 sm:h-9 sm:max-w-[20rem]"
        aria-label="Current user"
      >
        <SelectValue placeholder="Select user">
          {selectedUser
            ? userDisplayLabel(selectedUser.name, selectedUser.role)
            : null}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {users.map((u) => (
          <SelectItem key={u.id} value={u.id}>
            {userDisplayLabel(u.name, u.role)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
