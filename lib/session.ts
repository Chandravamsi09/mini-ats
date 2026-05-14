import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

export const SESSION_COOKIE = "currentUserId";

/**
 * Pure decision logic: given the raw cookie value and the list of known user
 * ids, decide which user id should be treated as "current". Falls back to the
 * first user. Kept pure so it can be unit-tested without Next.js or the DB.
 */
export function resolveUserId(
  cookieValue: string | undefined,
  allIds: string[]
): string | null {
  if (cookieValue && allIds.includes(cookieValue)) return cookieValue;
  return allIds[0] ?? null;
}

/** Load the current user and the full user list from the session cookie (server-only). */
export async function getCurrentUser() {
  const store = await cookies();
  const cookieValue = store.get(SESSION_COOKIE)?.value;
  const users = await prisma.user.findMany({ orderBy: { name: "asc" } });
  const id = resolveUserId(
    cookieValue,
    users.map((u) => u.id)
  );
  return {
    user: users.find((u) => u.id === id) ?? null,
    allUsers: users,
  };
}
