import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { getCurrentUser } from "@/lib/session";
import { UserSwitcher } from "@/components/user-switcher";

export async function Nav() {
  const { user: currentUser, allUsers: users } = await getCurrentUser();

  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <LayoutGrid className="h-5 w-5" />
            Mini ATS
          </Link>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/jobs" className="hover:text-foreground">
              Jobs
            </Link>
            <Link href="/candidates" className="hover:text-foreground">
              Candidates
            </Link>
          </nav>
        </div>
        <UserSwitcher users={users} currentUserId={currentUser?.id ?? null} />
      </div>
    </header>
  );
}
