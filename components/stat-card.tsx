import Link from "next/link";
import { cardMicroInteractionClass } from "@/lib/card-micro-interaction";
import { cn } from "@/lib/utils";

type StatCardProps = {
  href: string;
  label: string;
  value: number | string;
  hint?: string;
  className?: string;
};

export function StatCard({ href, label, value, hint, className }: StatCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        cardMicroInteractionClass(
          "group flex h-full min-h-[7.5rem] w-full min-w-0 flex-col rounded-2xl border border-border/80 bg-card p-5 shadow-sm ring-1 ring-foreground/5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6"
        ),
        className
      )}
    >
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight">
        {value}
      </p>
      {hint ? (
        <p className="mt-2 text-xs text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
          {hint}
        </p>
      ) : null}
    </Link>
  );
}
