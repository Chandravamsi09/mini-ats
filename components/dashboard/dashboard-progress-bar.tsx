import { cn } from "@/lib/utils";

type DashboardProgressBarProps = {
  value: number;
  max: number;
  className?: string;
  barClassName?: string;
  label: string;
};

export function DashboardProgressBar({
  value,
  max,
  className,
  barClassName,
  label,
}: DashboardProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const percent = Math.round((value / safeMax) * 100);

  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full bg-muted/60", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={`${label}: ${value} of ${safeMax}`}
    >
      <div
        className={cn(
          "h-full rounded-full bg-foreground/80 transition-[width] duration-200 ease-out",
          barClassName
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
