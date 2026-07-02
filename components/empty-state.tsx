import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-border/80 bg-muted/25 px-6 py-10 text-center shadow-sm ring-1 ring-foreground/5 sm:px-8",
        className
      )}
    >
      <p className="text-sm font-medium tracking-tight">{title}</p>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
