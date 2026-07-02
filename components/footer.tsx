import { pageContainerClass } from "@/components/page-header";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/80 bg-background/95">
      <div className={cn(pageContainerClass, "py-6 sm:py-8")}>
        <div className="flex w-full min-w-0 flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="min-w-0 space-y-1">
            <p className="font-medium tracking-tight text-foreground/90">
              Mini ATS · Internship Assessment
            </p>
            <p className="text-xs leading-relaxed sm:text-sm">
              Built with Next.js, TypeScript, Prisma & SQLite
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed md:text-right md:text-sm">
            Role-based offer approval workflow
          </p>
        </div>
      </div>
    </footer>
  );
}
