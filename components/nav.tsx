import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { pageContainerClass } from "@/components/page-header";
import { isHiringManager } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";
import { UserSwitcher } from "@/components/user-switcher";
import { cn } from "@/lib/utils";

export async function Nav() {
  const { user: currentUser, allUsers: users } = await getCurrentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div
        className={cn(
          pageContainerClass,
          "flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-3.5"
        )}
      >
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:gap-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-md font-semibold tracking-tight transition-colors duration-200 ease-out hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <LayoutGrid className="h-5 w-5" aria-hidden />
            Mini ATS
          </Link>
          <nav
            className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground sm:gap-x-5"
            aria-label="Main"
          >
            <Link
              href="/jobs"
              className="rounded-md transition-colors duration-200 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              Jobs
            </Link>
            <Link
              href="/candidates"
              className="rounded-md transition-colors duration-200 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              Candidates
            </Link>
            {currentUser && isHiringManager(currentUser) && (
              <Link
                href="/approvals"
                className="rounded-md transition-colors duration-200 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                Approvals
              </Link>
            )}
          </nav>
        </div>
        <div className="w-full min-w-0 sm:w-auto sm:max-w-[min(100%,20rem)] sm:shrink-0">
          <UserSwitcher users={users} currentUserId={currentUser?.id ?? null} />
        </div>
      </div>
    </header>
  );
}
